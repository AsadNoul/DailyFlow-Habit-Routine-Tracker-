# DailyFlow Widget Setup Guide

## iOS Widgets (Home Screen & Lock Screen)

### Prerequisites
1. Xcode 14+ with SwiftUI
2. iOS 14+ for home screen widgets
3. iOS 16+ for lock screen widgets

### Setup Steps

#### 1. Create Widget Extension in Xcode

1. Open your project in Xcode
2. File → New → Target → Widget Extension
3. Name it "DailyFlowWidget"
4. Check "Include Configuration Intent" for customizable widgets

#### 2. Widget Implementation (SwiftUI)

Create `DailyFlowWidget.swift`:

```swift
import WidgetKit
import SwiftUI

struct HabitEntry: TimelineEntry {
    let date: Date
    let habits: [Habit]
    let completionRate: Int
}

struct Habit: Codable {
    let name: String
    let emoji: String
    let isCompleted: Bool
    let streak: Int
}

struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> HabitEntry {
        HabitEntry(date: Date(), habits: [], completionRate: 0)
    }

    func getSnapshot(in context: Context, completion: @escaping (HabitEntry) -> ()) {
        // Fetch from UserDefaults shared with main app
        let entry = fetchHabits()
        completion(entry)
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<Entry>) -> ()) {
        let currentDate = Date()
        let entry = fetchHabits()

        // Update every hour
        let nextUpdate = Calendar.current.date(byAdding: .hour, value: 1, to: currentDate)!
        let timeline = Timeline(entries: [entry], policy: .after(nextUpdate))

        completion(timeline)
    }

    private func fetchHabits() -> HabitEntry {
        let userDefaults = UserDefaults(suiteName: "group.com.dailyflow.habittracker")
        let data = userDefaults?.data(forKey: "todayHabits") ?? Data()

        let habits = try? JSONDecoder().decode([Habit].self, from: data)
        let completed = habits?.filter { $0.isCompleted }.count ?? 0
        let total = habits?.count ?? 0
        let rate = total > 0 ? Int((Double(completed) / Double(total)) * 100) : 0

        return HabitEntry(
            date: Date(),
            habits: habits ?? [],
            completionRate: rate
        )
    }
}

struct DailyFlowWidgetEntryView : View {
    var entry: Provider.Entry
    @Environment(\.widgetFamily) var family

    var body: some View {
        switch family {
        case .systemSmall:
            SmallWidgetView(entry: entry)
        case .systemMedium:
            MediumWidgetView(entry: entry)
        case .systemLarge:
            LargeWidgetView(entry: entry)
        default:
            SmallWidgetView(entry: entry)
        }
    }
}

struct SmallWidgetView: View {
    let entry: HabitEntry

    var body: some View {
        ZStack {
            LinearGradient(
                colors: [Color(hex: "7B61FF"), Color(hex: "00E6A1")],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )

            VStack(spacing: 8) {
                Text("\(entry.completionRate)%")
                    .font(.system(size: 36, weight: .bold))
                    .foregroundColor(.white)

                Text("Today")
                    .font(.caption)
                    .foregroundColor(.white.opacity(0.9))

                HStack(spacing: 4) {
                    ForEach(entry.habits.prefix(3), id: \.name) { habit in
                        Text(habit.emoji)
                            .font(.system(size: 16))
                            .opacity(habit.isCompleted ? 1 : 0.5)
                    }
                }
            }
        }
    }
}

struct MediumWidgetView: View {
    let entry: HabitEntry

    var body: some View {
        ZStack {
            Color(hex: "1A1A1A")

            VStack(alignment: .leading, spacing: 12) {
                HStack {
                    Text("DailyFlow")
                        .font(.headline)
                        .foregroundColor(.white)

                    Spacer()

                    Text("\(entry.completionRate)%")
                        .font(.title2)
                        .fontWeight(.bold)
                        .foregroundColor(Color(hex: "00E6A1"))
                }

                ForEach(entry.habits.prefix(3), id: \.name) { habit in
                    HabitRow(habit: habit)
                }
            }
            .padding()
        }
    }
}

struct HabitRow: View {
    let habit: Habit

    var body: some View {
        HStack {
            Text(habit.emoji)
                .font(.system(size: 24))

            Text(habit.name)
                .font(.subheadline)
                .foregroundColor(.white)

            Spacer()

            Image(systemName: habit.isCompleted ? "checkmark.circle.fill" : "circle")
                .foregroundColor(habit.isCompleted ? Color(hex: "00E6A1") : .gray)
        }
    }
}

@main
struct DailyFlowWidget: Widget {
    let kind: String = "DailyFlowWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: Provider()) { entry in
            DailyFlowWidgetEntryView(entry: entry)
        }
        .configurationDisplayName("Daily Progress")
        .description("Track your daily habit completion at a glance")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge])
    }
}
```

#### 3. Share Data Between App and Widget

In your React Native code, use shared UserDefaults:

```typescript
import { NativeModules } from 'react-native';

const { SharedGroupUserDefaults } = NativeModules;

export const updateWidgetData = async (habits: Habit[]) => {
  try {
    const todayHabits = habits.map(h => ({
      name: h.name,
      emoji: h.emoji,
      isCompleted: h.completedDates.includes(getTodayString()),
      streak: h.streak,
    }));

    // Write to shared UserDefaults
    await SharedGroupUserDefaults.set(
      'group.com.dailyflow.habittracker',
      'todayHabits',
      JSON.stringify(todayHabits)
    );

    // Request widget timeline reload
    await WidgetCenter.reloadAllTimelines();
  } catch (error) {
    console.error('Error updating widget:', error);
  }
};
```

#### 4. Configure App Groups

1. In Xcode, select your main app target
2. Go to "Signing & Capabilities"
3. Add "App Groups" capability
4. Create group: `group.com.dailyflow.habittracker`
5. Add the same App Group to the Widget Extension target

#### 5. Info.plist Configuration

Add to Widget Extension's Info.plist:

```xml
<key>NSExtension</key>
<dict>
    <key>NSExtensionPointIdentifier</key>
    <string>com.apple.widgetkit-extension</string>
</dict>
```

## Android Widgets (Home Screen)

### Prerequisites
1. Android 12+ for modern widgets
2. Jetpack Glance library

### Setup Steps

#### 1. Create Widget Provider

Create `HabitWidgetProvider.kt`:

```kotlin
class HabitWidgetProvider : GlanceAppWidgetReceiver() {
    override val glanceAppWidget: GlanceAppWidget = HabitWidget()
}

class HabitWidget : GlanceAppWidget() {
    override suspend fun provideGlance(context: Context, id: GlanceId) {
        provideContent {
            val habits = loadHabits(context)
            val completionRate = calculateCompletionRate(habits)

            Column(
                modifier = GlanceModifier
                    .fillMaxSize()
                    .background(Color(0xFF7B61FF))
                    .padding(16.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "$completionRate%",
                    style = TextStyle(
                        fontSize = 36.sp,
                        fontWeight = FontWeight.Bold,
                        color = ColorProvider(Color.White)
                    )
                )

                Text(
                    text = "Today",
                    style = TextStyle(
                        fontSize = 14.sp,
                        color = ColorProvider(Color.White.copy(alpha = 0.9f))
                    )
                )

                Spacer(modifier = GlanceModifier.height(16.dp))

                habits.take(3).forEach { habit ->
                    HabitRow(habit)
                }
            }
        }
    }
}
```

#### 2. Register Widget in AndroidManifest.xml

```xml
<receiver
    android:name=".widget.HabitWidgetProvider"
    android:exported="true">
    <intent-filter>
        <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
    </intent-filter>
    <meta-data
        android:name="android.appwidget.provider"
        android:resource="@xml/habit_widget_info" />
</receiver>
```

## Widget Features

### Available Widget Sizes

**iOS:**
- Small: Completion percentage + top 3 habit emojis
- Medium: Habit list with checkboxes (3-4 habits)
- Large: Full habit list + weekly chart

**Android:**
- Small (2x2): Completion percentage
- Medium (4x2): Habit list with checkboxes
- Large (4x4): Full stats with chart

### Update Frequency

- Widgets update every hour automatically
- Manual refresh when habits are toggled in main app
- Background refresh when app data changes

### Widget Actions

- Tap widget → Opens main app
- Tap habit → Mark as complete (iOS 17+, Android 12+)
- Long press → Widget configuration options

## Testing Widgets

### iOS
```bash
# Run widget extension
open -a Simulator
xcrun simctl spawn booted notify_post com.apple.mobile.widget.update
```

### Android
```bash
adb shell am broadcast -a android.appwidget.action.APPWIDGET_UPDATE
```

## Troubleshooting

### Widget Not Updating
- Check App Group configuration
- Verify shared UserDefaults/SharedPreferences
- Ensure widget timeline reload is called
- Check widget update frequency limits

### Data Not Syncing
- Verify App Group ID matches
- Check file permissions
- Ensure data format is correct (JSON encoding)

### Widget Crashes
- Check iOS/Android version compatibility
- Verify all required frameworks are linked
- Check for null/undefined data handling

## Resources

- [iOS WidgetKit Documentation](https://developer.apple.com/documentation/widgetkit)
- [Android Glance Library](https://developer.android.com/jetpack/compose/glance)
- [Expo Widget Support](https://docs.expo.dev/)

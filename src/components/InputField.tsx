import React from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { Theme } from '../theme/colors';

interface InputFieldProps extends TextInputProps {
  label: string;
  theme: Theme;
  error?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  theme,
  error,
  ...props
}) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.text }]}>
        {label}
      </Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.surface,
            color: theme.text,
            borderColor: error ? theme.error : theme.border,
          },
        ]}
        placeholderTextColor={theme.textSecondary}
        {...props}
      />
      {error && (
        <Text style={[styles.error, { color: theme.error }]}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1.5,
  },
  error: {
    fontSize: 13,
    marginTop: 4,
  },
});

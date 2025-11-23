import * as IAP from 'react-native-iap';
import { Platform } from 'react-native';
import { ENV } from '../config/env';

// Product IDs (must match App Store Connect / Google Play Console)
export const PRODUCT_IDS = {
  MONTHLY: 'com.dailyflow.premium.monthly',
  YEARLY: 'com.dailyflow.premium.yearly',
  LIFETIME: 'com.dailyflow.premium.lifetime',
};

export interface PremiumProduct {
  productId: string;
  title: string;
  description: string;
  price: string;
  localizedPrice: string;
  currency: string;
}

// Initialize IAP connection
export const initializeIAP = async (): Promise<boolean> => {
  try {
    await IAP.initConnection();
    console.log('IAP connection initialized');

    // Set up purchase listeners
    const purchaseUpdateSubscription = IAP.purchaseUpdatedListener(
      async (purchase: any) => {
        console.log('Purchase updated:', purchase);

        try {
          const receipt = purchase.transactionId;
          if (receipt) {
            // Verify receipt with your backend here
            // await verifyReceipt(receipt);

            // Finish transaction
            await IAP.finishTransaction({ purchase, isConsumable: false });

            // Update user's premium status in Supabase
            // await updatePremiumStatus(true);

            console.log('Purchase successful!');
          }
        } catch (error) {
          console.error('Error processing purchase:', error);
        }
      }
    );

    const purchaseErrorSubscription = IAP.purchaseErrorListener((error) => {
      console.warn('Purchase error:', error);
    });

    return true;
  } catch (error) {
    console.error('Error initializing IAP:', error);
    return false;
  }
};

// Get available products
export const getProducts = async (): Promise<PremiumProduct[]> => {
  try {
    const products = await (IAP as any).getProducts(Object.values(PRODUCT_IDS));

    return products.map((product: any) => ({
      productId: product.productId,
      title: product.title,
      description: product.description,
      price: product.price,
      localizedPrice: product.localizedPrice,
      currency: product.currency,
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

// Purchase a product
export const purchaseProduct = async (productId: string): Promise<boolean> => {
  try {
    if (!ENV.ENABLE_PREMIUM_FEATURES) {
      console.warn('Premium features not enabled');
      return false;
    }

    const purchase = await (IAP as any).requestPurchase(productId);
    return !!purchase;
  } catch (error) {
    console.error('Error purchasing product:', error);
    return false;
  }
};

// Restore purchases
export const restorePurchases = async (): Promise<boolean> => {
  try {
    const purchases = await IAP.getAvailablePurchases();
    console.log('Available purchases:', purchases);

    if (purchases && purchases.length > 0) {
      // User has active purchases
      // Update premium status in your backend
      return true;
    }

    return false;
  } catch (error) {
    console.error('Error restoring purchases:', error);
    return false;
  }
};

// Check if user has active subscription
export const checkSubscriptionStatus = async (): Promise<boolean> => {
  try {
    const purchases = await IAP.getAvailablePurchases();

    const hasPremium = purchases.some(purchase =>
      Object.values(PRODUCT_IDS).includes(purchase.productId)
    );

    return hasPremium;
  } catch (error) {
    console.error('Error checking subscription status:', error);
    return false;
  }
};

// Clean up IAP connection
export const endIAPConnection = async () => {
  try {
    await IAP.endConnection();
    console.log('IAP connection ended');
  } catch (error) {
    console.error('Error ending IAP connection:', error);
  }
};

// Mock payment for development/testing
export const mockPremiumPurchase = async (): Promise<boolean> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  // In a real app, you'd update this in Supabase
  console.log('Mock premium purchase successful!');
  return true;
};

// Stripe Web Checkout (for web version)
export const createStripeCheckoutSession = async (
  priceId: string,
  userId: string
): Promise<string | null> => {
  try {
    // This would call your backend API endpoint that creates a Stripe checkout session
    // const response = await fetch('YOUR_API/create-checkout-session', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ priceId, userId }),
    // });
    // const { sessionUrl } = await response.json();
    // return sessionUrl;

    console.log('Stripe checkout not implemented - use IAP for mobile');
    return null;
  } catch (error) {
    console.error('Error creating Stripe checkout session:', error);
    return null;
  }
};

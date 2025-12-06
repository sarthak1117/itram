// utils/cartStore.tsx
'use client'; // This file manages state/localStorage, so it must be a Client Component

import { useState, useEffect, createContext, useContext, useCallback } from 'react';
import React from 'react';

// ======================= 1. TYPES =======================

/**
 * Defines the structure for an item stored in the cart.
 */
type CartItem = {
    id: string;
    name: string;
    price: number;
    image: string; // URL for the product image
    quantity: number;
};

/**
 * Defines the contract for the Cart Context value.
 */
type CartContextType = {
    cart: CartItem[];
    addToCart: (item: Omit<CartItem, 'quantity'>) => void;
    updateQuantity: (id: string, change: number) => void;
    removeFromCart: (id: string) => void;
    getTotal: () => number;
    getCartCount: () => number;
    clearCart: () => void;
};


// ======================= 2. CONTEXT & HOOK =======================

const CartContext = createContext<CartContextType | undefined>(undefined);

/**
 * Custom hook to easily consume cart state and actions.
 * Throws an error if used outside of a CartProvider.
 */
export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};


// ======================= 3. PROVIDER COMPONENT =======================

/**
 * Provides cart state and logic to the application.
 * Handles loading/saving state to localStorage.
 */
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const STORAGE_KEY = "cart";

    // --- Load from localStorage on mount (Client-side effect) ---
    useEffect(() => {
        try {
            const storedCart = localStorage.getItem(STORAGE_KEY);
            if (storedCart) {
                setCart(JSON.parse(storedCart));
            }
        } catch (error) {
            console.error("Error loading cart from localStorage:", error);
            setCart([]); // Reset if localStorage fails
        }
    }, []);

    // --- Save to localStorage whenever cart changes ---
    useEffect(() => {
        try {
            if (cart.length > 0 || localStorage.getItem(STORAGE_KEY) !== null) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
            }
        } catch (error) {
            console.error("Error saving cart to localStorage:", error);
        }
    }, [cart]);


    // --- Core Cart Actions ---

    /**
     * Adds a new item or increments the quantity of an existing item.
     */
    const addToCart = useCallback((item: Omit<CartItem, 'quantity'>) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(i => i.id === item.id);
            if (existingItem) {
                return prevCart.map(i =>
                    i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                );
            }
            return [...prevCart, { ...item, quantity: 1 }];
        });
    }, []);

    /**
     * Changes the quantity of an item by a specified amount (+1 or -1).
     * If quantity reaches 0 or less, the item is removed.
     */
    const updateQuantity = useCallback((id: string, change: number) => {
        setCart(prevCart => {
            const newCart = prevCart.map(i =>
                i.id === id ? { ...i, quantity: i.quantity + change } : i
            );
            
            // Filter out items with quantity <= 0
            return newCart.filter(i => i.quantity > 0);
        });
    }, []);

    /**
     * Removes an item completely from the cart.
     */
    const removeFromCart = useCallback((id: string) => {
        setCart(prevCart => prevCart.filter(i => i.id !== id));
    }, []);
    
    /**
     * Clears the entire cart. Used after a successful checkout.
     */
    const clearCart = useCallback(() => {
        setCart([]);
    }, []);

    /**
     * Calculates the total number of items in the cart.
     */
    const getCartCount = useCallback(() => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    }, [cart]);

    /**
     * Calculates the total price of all items in the cart.
     */
    const getTotal = useCallback(() => {
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
    }, [cart]);

    
    // ======================= 4. CONTEXT VALUE =======================
    const value = {
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        getTotal,
        getCartCount,
        clearCart,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};
import { createContext, useReducer } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

const initialState = {
  items: [],
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case "AddToCart": {
      const isExisting = state.items.find(
        (item) => item._id === action.payload._id
      );
      if (isExisting) {
        return state;
      } else {
        return {
          items: [...state.items, action.payload],
        };
      }
    }

    case "RemoveFromCart": {
      const updatedItems = state.items.filter(
        (item) => item._id !== action.payload
      );
      return {
        items: updatedItems,
      };
    }

    case "Increment": {
      const updatedItems = state.items.map((item) =>
        item._id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      return { items: updatedItems };
    }

    case "Decrement": {
      const updatedItems = state.items.map((item) =>
        item._id === action.payload && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
      return { items: updatedItems };
    }

    case "ClearCart": {
      return { items: [] };
    }

    default:
      return state;
  }
};
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

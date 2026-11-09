/**
 * FoodCard Component
 * Gradient red theme, appetizing food photography, Indian veg icon, name, price,
 * availability status, and smooth transition from Add button into [- Qty +] steppers.
 */
import React, { useState } from 'react';
import { MenuItem } from '../types/index.ts';
import { useCanteen } from '../context/CanteenContext.tsx';
import { getFoodTheme } from '../data/menuData.ts';
import { Plus, Minus, Clock, Utensils, Check } from 'lucide-react';

interface FoodCardProps {
  item: MenuItem;
  index: number;
}

export const FoodCard: React.FC<FoodCardProps> = ({ item }) => {
  const { cart, addItemToCart, updateCartQuantity } = useCanteen();
  const [justAdded, setJustAdded] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Retrieve matching color theme and glow gradient based on food item
  const theme = getFoodTheme(item.id);

  // Find quantity in cart
  const cartItem = cart.find((ci) => ci.menuItem.id === item.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    if (!item.available) return;
    addItemToCart(item, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 800);
  };

  const handleIncrement = () => {
    updateCartQuantity(item.id, 1);
  };

  const handleDecrement = () => {
    updateCartQuantity(item.id, -1);
  };

  return (
    <div
      className={`group relative bg-white rounded-2xl sm:rounded-3xl border border-red-900/10 ${theme.cardBorderHover} overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col ${
        !item.available ? 'opacity-60 grayscale-[30%]' : ''
      }`}
    >
      {/* Food Visual Container with Matching Ambient Food Glow */}
      <div className={`relative aspect-[4/3] w-full overflow-hidden flex items-center justify-center p-3 transition-colors duration-300 ${theme.imageBgGlow}`}>
        {/* Subtle radial ambient reflection */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-white/40 pointer-events-none" />

        {!imgError ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            className={`w-full h-full object-contain transition-all duration-300 group-hover:scale-108 drop-shadow-md select-none ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-100 to-rose-50 text-red-800 p-4 text-center">
            <Utensils className="w-8 h-8 opacity-40 mb-1" />
            <span className="font-bold text-sm">{item.name}</span>
          </div>
        )}

        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 bg-gray-200/70 animate-pulse" />
        )}

        {/* Veg Badge & Category Tag */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
          {/* Standard Indian Veg Symbol */}
          <div
            className="w-5 h-5 bg-white/95 rounded-md flex items-center justify-center p-0.5 shadow-xs"
            title="100% Pure Vegetarian"
          >
            <div className="w-3.5 h-3.5 border-2 border-emerald-600 rounded-[3px] flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            </div>
          </div>

          <span className="text-[11px] font-semibold tracking-wide text-white bg-black/65 backdrop-blur-md px-2 py-0.5 rounded-md shadow-2xs">
            {item.category}
          </span>
        </div>

        {/* Prep Time Estimate */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 text-[11px] font-medium text-white/95 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md shadow-2xs">
          <Clock className="w-3 h-3 text-amber-300" />
          <span>{item.prepTimeMinutes} mins</span>
        </div>

        {/* Availability Badge if Sold Out */}
        {!item.available && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center z-20">
            <span className="text-xs font-bold text-white bg-red-600 px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-display font-bold text-base sm:text-lg text-[#1A1A1A] group-hover:text-red-700 transition-colors leading-snug">
              {item.name}
            </h3>
            {/* Price matching food tone */}
            <span className={`font-mono tabular-nums font-extrabold text-base sm:text-lg shrink-0 ${theme.priceColor}`}>
              ₹{item.price}
            </span>
          </div>

          <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-3">
            {item.description}
          </p>
        </div>

        {/* Action Button: Matches most color of the food as a color glow gradient */}
        <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
          <span className="text-[11px] text-gray-500 font-medium">
            {item.calories ? `${item.calories} kcal` : 'Freshly cooked'}
          </span>

          {quantity === 0 ? (
            <button
              onClick={handleAdd}
              disabled={!item.available}
              className={`relative overflow-hidden px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 ${
                item.available
                  ? `${theme.buttonGradient} ${theme.buttonGlow} text-white`
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
              }`}
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span className="tracking-wide">Add</span>
              {justAdded && (
                <span className="absolute inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center text-white text-xs font-bold animate-in fade-in duration-150">
                  <Check className="w-4 h-4 mr-1 text-white" /> Added
                </span>
              )}
            </button>
          ) : (
            /* Quantity Steppers matching food color theme */
            <div className={`flex items-center gap-2 border rounded-xl p-1 shadow-2xs ${theme.stepperContainer}`}>
              <button
                onClick={handleDecrement}
                className="w-7 h-7 rounded-lg bg-white text-gray-800 hover:bg-gray-100 flex items-center justify-center font-bold text-xs transition-colors shadow-2xs cursor-pointer"
                title="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>

              <span className={`w-5 text-center font-mono font-bold text-xs tabular-nums ${theme.stepperText}`}>
                {quantity}
              </span>

              <button
                onClick={handleIncrement}
                className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs transition-colors shadow-2xs cursor-pointer ${theme.stepperBtn}`}
                title="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

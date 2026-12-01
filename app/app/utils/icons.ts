// Phosphor icons (MIT, @phosphor-icons/core) — duotone for content, regular for UI glyphs.
// Only the icons listed here are bundled. Add a line to use a new one.
import d_car from '@phosphor-icons/core/assets/duotone/car-duotone.svg?raw'
import d_car_profile from '@phosphor-icons/core/assets/duotone/car-profile-duotone.svg?raw'
import d_steering_wheel from '@phosphor-icons/core/assets/duotone/steering-wheel-duotone.svg?raw'
import d_gas_pump from '@phosphor-icons/core/assets/duotone/gas-pump-duotone.svg?raw'
import d_gear_six from '@phosphor-icons/core/assets/duotone/gear-six-duotone.svg?raw'
import d_users from '@phosphor-icons/core/assets/duotone/users-duotone.svg?raw'
import d_suitcase_rolling from '@phosphor-icons/core/assets/duotone/suitcase-rolling-duotone.svg?raw'
import d_calendar_check from '@phosphor-icons/core/assets/duotone/calendar-check-duotone.svg?raw'
import d_calendar_x from '@phosphor-icons/core/assets/duotone/calendar-x-duotone.svg?raw'
import d_map_pin from '@phosphor-icons/core/assets/duotone/map-pin-duotone.svg?raw'
import d_phone from '@phosphor-icons/core/assets/duotone/phone-duotone.svg?raw'
import d_whatsapp_logo from '@phosphor-icons/core/assets/duotone/whatsapp-logo-duotone.svg?raw'
import d_envelope_simple from '@phosphor-icons/core/assets/duotone/envelope-simple-duotone.svg?raw'
import d_clock from '@phosphor-icons/core/assets/duotone/clock-duotone.svg?raw'
import d_shield_check from '@phosphor-icons/core/assets/duotone/shield-check-duotone.svg?raw'
import d_seal_check from '@phosphor-icons/core/assets/duotone/seal-check-duotone.svg?raw'
import d_airplane_landing from '@phosphor-icons/core/assets/duotone/airplane-landing-duotone.svg?raw'
import d_key from '@phosphor-icons/core/assets/duotone/key-duotone.svg?raw'
import d_magnifying_glass from '@phosphor-icons/core/assets/duotone/magnifying-glass-duotone.svg?raw'
import d_road_horizon from '@phosphor-icons/core/assets/duotone/road-horizon-duotone.svg?raw'
import d_hand_coins from '@phosphor-icons/core/assets/duotone/hand-coins-duotone.svg?raw'
import d_headset from '@phosphor-icons/core/assets/duotone/headset-duotone.svg?raw'
import d_clipboard_text from '@phosphor-icons/core/assets/duotone/clipboard-text-duotone.svg?raw'
import d_credit_card from '@phosphor-icons/core/assets/duotone/credit-card-duotone.svg?raw'
import d_chat_circle_dots from '@phosphor-icons/core/assets/duotone/chat-circle-dots-duotone.svg?raw'
import d_currency_eur from '@phosphor-icons/core/assets/duotone/currency-eur-duotone.svg?raw'
import d_check_circle from '@phosphor-icons/core/assets/duotone/check-circle-duotone.svg?raw'
import d_paint_bucket from '@phosphor-icons/core/assets/duotone/paint-bucket-duotone.svg?raw'
import r_arrow_right from '@phosphor-icons/core/assets/regular/arrow-right.svg?raw'
import r_arrow_left from '@phosphor-icons/core/assets/regular/arrow-left.svg?raw'
import r_arrow_up_right from '@phosphor-icons/core/assets/regular/arrow-up-right.svg?raw'
import r_caret_down from '@phosphor-icons/core/assets/regular/caret-down.svg?raw'
import r_plus from '@phosphor-icons/core/assets/regular/plus.svg?raw'
import r_list from '@phosphor-icons/core/assets/regular/list.svg?raw'
import r_x from '@phosphor-icons/core/assets/regular/x.svg?raw'
import r_check from '@phosphor-icons/core/assets/regular/check.svg?raw'
import r_minus from '@phosphor-icons/core/assets/regular/minus.svg?raw'

export const icons = {
  'car': d_car,
  'car-profile': d_car_profile,
  'steering-wheel': d_steering_wheel,
  'gas-pump': d_gas_pump,
  'gear-six': d_gear_six,
  'users': d_users,
  'suitcase-rolling': d_suitcase_rolling,
  'calendar-check': d_calendar_check,
  'calendar-x': d_calendar_x,
  'map-pin': d_map_pin,
  'phone': d_phone,
  'whatsapp-logo': d_whatsapp_logo,
  'envelope-simple': d_envelope_simple,
  'clock': d_clock,
  'shield-check': d_shield_check,
  'seal-check': d_seal_check,
  'airplane-landing': d_airplane_landing,
  'key': d_key,
  'magnifying-glass': d_magnifying_glass,
  'road-horizon': d_road_horizon,
  'hand-coins': d_hand_coins,
  'headset': d_headset,
  'clipboard-text': d_clipboard_text,
  'credit-card': d_credit_card,
  'chat-circle-dots': d_chat_circle_dots,
  'currency-eur': d_currency_eur,
  'check-circle': d_check_circle,
  'paint-bucket': d_paint_bucket,
  'arrow-right': r_arrow_right,
  'arrow-left': r_arrow_left,
  'arrow-up-right': r_arrow_up_right,
  'caret-down': r_caret_down,
  'plus': r_plus,
  'list': r_list,
  'x': r_x,
  'check': r_check,
  'minus': r_minus,
} as const
export type IconName = keyof typeof icons

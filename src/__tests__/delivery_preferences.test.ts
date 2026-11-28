import { describe, it, expect, beforeEach } from 'vitest';
import { useCustomerStore } from '@/store/customerStore';
import { DeliveryPreference } from '@/types/ecommerce';

describe('DELIVERY PREFERENCES & COUNTDOWN LOGIC SUITE', () => {
  beforeEach(() => {
    useCustomerStore.setState({
      deliveryPreference: 'hand_over_in_person',
      deliveryNotes: '',
    });
  });

  it('1. initializes with default delivery preference hand_over_in_person', () => {
    const pref = useCustomerStore.getState().deliveryPreference;
    expect(pref).toBe('hand_over_in_person');
  });

  it('2. updates and persists customer delivery preference correctly', () => {
    const preferences: DeliveryPreference[] = [
      'leave_at_door',
      'call_before_delivery',
      'dont_ring_bell',
      'hand_over_in_person',
    ];

    for (const p of preferences) {
      useCustomerStore.getState().setDeliveryPreference(p);
      expect(useCustomerStore.getState().deliveryPreference).toBe(p);
    }
  });

  it('3. accurately calculates 15-minute dispatch cycle countdown windows', () => {
    const computeCountdown = (epochSeconds: number) => {
      const cycleLength = 900; // 15 mins
      const remaining = cycleLength - (epochSeconds % cycleLength);
      const minutes = Math.floor(remaining / 60);
      const seconds = remaining % 60;
      return { remaining, minutes, seconds };
    };

    // Exactly at start of 15 min cycle (e.g. 0s)
    const t0 = computeCountdown(0);
    expect(t0.remaining).toBe(900);
    expect(t0.minutes).toBe(15);
    expect(t0.seconds).toBe(0);

    // Halfway through (450s)
    const tHalf = computeCountdown(450);
    expect(tHalf.remaining).toBe(450);
    expect(tHalf.minutes).toBe(7);
    expect(tHalf.seconds).toBe(30);

    // 10 seconds before cutoff (890s)
    const tEnd = computeCountdown(890);
    expect(tEnd.remaining).toBe(10);
    expect(tEnd.minutes).toBe(0);
    expect(tEnd.seconds).toBe(10);
  });

  it('4. calculates minimum order threshold and free delivery delta correctly', () => {
    const minThreshold = 99;
    const freeDeliveryThreshold = 199;

    const calcThresholds = (cartTotal: number) => {
      const isBelowMin = cartTotal < minThreshold;
      const amountNeededForMin = Math.max(0, minThreshold - cartTotal);
      const amountNeededForFree = Math.max(0, freeDeliveryThreshold - cartTotal);
      const isFreeUnlocked = cartTotal >= freeDeliveryThreshold;

      return { isBelowMin, amountNeededForMin, amountNeededForFree, isFreeUnlocked };
    };

    const cart50 = calcThresholds(50);
    expect(cart50.isBelowMin).toBe(true);
    expect(cart50.amountNeededForMin).toBe(49);
    expect(cart50.amountNeededForFree).toBe(149);
    expect(cart50.isFreeUnlocked).toBe(false);

    const cart120 = calcThresholds(120);
    expect(cart120.isBelowMin).toBe(false);
    expect(cart120.amountNeededForMin).toBe(0);
    expect(cart120.amountNeededForFree).toBe(79);
    expect(cart120.isFreeUnlocked).toBe(false);

    const cart250 = calcThresholds(250);
    expect(cart250.isBelowMin).toBe(false);
    expect(cart250.amountNeededForMin).toBe(0);
    expect(cart250.amountNeededForFree).toBe(0);
    expect(cart250.isFreeUnlocked).toBe(true);
  });
});

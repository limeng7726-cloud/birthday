import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Birthday } from '../types';

interface BirthdayState {
  birthdays: Birthday[];
  addBirthday: (birthday: Omit<Birthday, 'id' | 'createdAt'>) => void;
  updateBirthday: (id: string, birthday: Partial<Omit<Birthday, 'id' | 'createdAt'>>) => void;
  deleteBirthday: (id: string) => void;
  getBirthday: (id: string) => Birthday | undefined;
}

export const useBirthdayStore = create<BirthdayState>()(
  persist(
    (set, get) => ({
      birthdays: [],
      addBirthday: (birthday) => {
        const newBirthday: Birthday = {
          ...birthday,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          birthdays: [...state.birthdays, newBirthday],
        }));
      },
      updateBirthday: (id, updatedBirthday) => {
        set((state) => ({
          birthdays: state.birthdays.map((b) =>
            b.id === id ? { ...b, ...updatedBirthday } : b
          ),
        }));
      },
      deleteBirthday: (id) => {
        set((state) => ({
          birthdays: state.birthdays.filter((b) => b.id !== id),
        }));
      },
      getBirthday: (id) => {
        return get().birthdays.find((b) => b.id === id);
      },
    }),
    {
      name: 'birthday-storage',
    }
  )
);

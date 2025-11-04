import type { Player } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getAvatarUrl = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageUrl || '';

export const playersData: Player[] = [];

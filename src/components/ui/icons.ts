import { Building2, Fingerprint, House, Landmark, Scale, Users, type LucideIcon } from 'lucide-react'
import type { IconKey } from '../../config/types.ts'

/** Mapeia as chaves usadas em `firmData.ts` para ícones Lucide. */
export const areaIcons: Record<IconKey, LucideIcon> = {
  building: Building2,
  landmark: Landmark,
  scale: Scale,
  users: Users,
  house: House,
  fingerprint: Fingerprint,
}

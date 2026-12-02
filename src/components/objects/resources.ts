import { BoxGeometry, CylinderGeometry, MeshStandardMaterial, SphereGeometry, TorusGeometry } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { theme } from '../../config/environment'

export const geometry = {
  box: new BoxGeometry(1, 1, 1),
  rounded: new RoundedBoxGeometry(1, 1, 1, 2, 0.06),
  cylinder: new CylinderGeometry(1, 1, 1, 20),
  sphere: new SphereGeometry(1, 16, 12),
  torus: new TorusGeometry(1, 0.1, 8, 32),
}
export const materials = {
  cream: new MeshStandardMaterial({ color: theme.cream, roughness: 0.85 }),
  wall: new MeshStandardMaterial({ color: theme.wall, roughness: 0.95 }),
  wood: new MeshStandardMaterial({ color: theme.wood, roughness: 0.72 }),
  lightWood: new MeshStandardMaterial({ color: theme.lightWood, roughness: 0.64 }),
  darkWood: new MeshStandardMaterial({ color: theme.darkWood, roughness: 0.6 }),
  charcoal: new MeshStandardMaterial({ color: theme.charcoal, roughness: 0.48 }),
  metal: new MeshStandardMaterial({ color: theme.metal, roughness: 0.3, metalness: 0.65 }),
  brass: new MeshStandardMaterial({ color: theme.brass, roughness: 0.3, metalness: 0.7 }),
  rose: new MeshStandardMaterial({ color: theme.rose, roughness: 0.95 }),
  burgundy: new MeshStandardMaterial({ color: theme.burgundy, roughness: 0.9 }),
  lavender: new MeshStandardMaterial({ color: theme.lavender, roughness: 0.85 }),
  green: new MeshStandardMaterial({ color: '#58624b', roughness: 0.9 }),
  screen: new MeshStandardMaterial({ color: '#242b2b', roughness: 0.36, emissive: '#344546', emissiveIntensity: 0.35 }),
  light: new MeshStandardMaterial({ color: '#ffe5b6', emissive: '#ffd99b', emissiveIntensity: 1.1 }),
  glass: new MeshStandardMaterial({ color: '#416471', metalness: 0.55, roughness: 0.14 }),
}
export type MaterialName = keyof typeof materials


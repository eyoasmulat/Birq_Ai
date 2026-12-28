import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
export type SectionId = 'home' | 'about' | 'how' | 'features' | 'why' | 'pricing' | 'blog' | 'contact'
export type PlanName = 'Starter' | 'Normal' | 'VIP'
export interface NavigationLink { label: string; id: SectionId }
export interface ModuleDefinition { name: string; icon: LucideIcon; text: string; items: string[] }
export interface WorkflowStep { title: string; icon: LucideIcon; description: string; summary?: string; detail?: string }
export interface PlanDefinition { name: PlanName; price: string; audience: string; users: string; features: string[]; button: string }
export interface ModalProps { title: string; onClose: () => void; children: ReactNode }
export interface ContactProps { plan: PlanName | ''; onPlanChange: (plan: PlanName | '') => void }

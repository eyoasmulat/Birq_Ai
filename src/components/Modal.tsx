import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { ModalProps } from '../types/erp'
export function Modal({title, onClose, children}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => { if (dialog?.open) dialog.close() }
  }, [])
  return <dialog ref={ref} aria-label={title} onCancel={event => {event.preventDefault(); onClose()}} onClick={e => {if(e.target === e.currentTarget) onClose()}} className="card m-auto w-[min(90vw,420px)] p-6 shadow-xl backdrop:bg-navy/50">
    <div className="flex justify-between items-center gap-4"><h2 className="font-bold text-xl">{title}</h2><button type="button" onClick={onClose} aria-label="Close"><X size={20}/></button></div>
    {children}
  </dialog>
}


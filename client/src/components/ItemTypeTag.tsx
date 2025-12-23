import React from 'react';
import { BookOpen, Video, Zap, BookMarked, GraduationCap } from 'lucide-react';
import { ItemType } from '@/hooks/useStudyPlan';

interface ItemTypeTagProps {
  type: ItemType;
  size?: 'sm' | 'md';
}

export function ItemTypeTag({ type, size = 'sm' }: ItemTypeTagProps) {
  const config: Record<ItemType, any> = {
    course: {
      icon: GraduationCap,
      label: 'Curso',
      bgColor: 'bg-blue-50 dark:bg-blue-950',
      textColor: 'text-blue-700 dark:text-blue-300',
      borderColor: 'border-blue-200 dark:border-blue-700',
    },
    reading: {
      icon: BookOpen,
      label: 'Leitura',
      bgColor: 'bg-cyan-50 dark:bg-cyan-950',
      textColor: 'text-cyan-700 dark:text-cyan-300',
      borderColor: 'border-cyan-200 dark:border-cyan-700',
    },
    video: {
      icon: Video,
      label: 'Vídeo',
      bgColor: 'bg-purple-50 dark:bg-purple-950',
      textColor: 'text-purple-700 dark:text-purple-300',
      borderColor: 'border-purple-200 dark:border-purple-700',
    },
    learning: {
      icon: BookMarked,
      label: 'Aprendizado',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950',
      textColor: 'text-emerald-700 dark:text-emerald-300',
      borderColor: 'border-emerald-200 dark:border-emerald-700',
    },
    project: {
      icon: Zap,
      label: 'Projeto',
      bgColor: 'bg-amber-50 dark:bg-amber-950',
      textColor: 'text-amber-700 dark:text-amber-300',
      borderColor: 'border-amber-200 dark:border-amber-700',
    },
  };

  const { icon: Icon, label, bgColor, textColor, borderColor } = config[type];

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs gap-1',
    md: 'px-3 py-1.5 text-sm gap-2',
  };

  return (
    <div
      className={`inline-flex items-center ${sizeClasses[size]} rounded-full border ${bgColor} ${textColor} ${borderColor} font-medium`}
    >
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />
      <span>{label}</span>
    </div>
  );
}

'use client';

import { MotionConfig } from 'framer-motion';
import Cursor from '@/components/primitives/Cursor';
import ScrollProgress from '@/components/ScrollProgress';

export default function ClientLayout({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <ScrollProgress />
      {children}
    </MotionConfig>
  );
}

'use client'

import React, { useEffect } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'

/** A number that rolls smoothly to its new value instead of jumping. */
export function AnimatedNumber({ value, format = (n) => Math.round(n).toLocaleString(), className }: {
  value: number
  format?: (n: number) => string
  className?: string
}) {
  const spring = useSpring(value, { stiffness: 260, damping: 32, mass: 0.6 })
  const text = useTransform(spring, (n) => format(n))
  useEffect(() => {
    spring.set(value)
  }, [value, spring])
  return <motion.span className={`tabular-nums ${className ?? ''}`}>{text}</motion.span>
}

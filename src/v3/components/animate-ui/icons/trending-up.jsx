'use client';

import * as React from 'react';
import { motion } from 'motion/react';

import { getVariants, useAnimateIconContext, IconWrapper, } from '@/v3/vendor/animate-ui/icons';

const animations = {
    default: {
        line: {
            initial: { pathLength: 1, opacity: 1 },
            animate: {
                pathLength: [0, 1],
                opacity: [0, 1],
                transition: { duration: 0.5, ease: 'easeInOut' },
            },
        },
        tip: {
            initial: { opacity: 1, scale: 1, transformOrigin: '100% 0%' },
            animate: {
                opacity: [0, 0, 1],
                scale: [0.3, 0.3, 1],
                transformOrigin: '100% 0%',
                transition: { duration: 0.6, ease: 'easeOut', times: [0, 0.6, 1] },
            },
        },
    },
};

const IconComponent = React.forwardRef(function IconComponent({ size, ...props }, ref) {
    const { controls } = useAnimateIconContext();
    const variants = getVariants(animations);

    return (<motion.svg ref={ref} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <motion.path d="M2 17l6.5-6.5 5 5L22 7" variants={variants.line} initial="initial" animate={controls}/>
      <motion.path d="M16 7h6v6" variants={variants.tip} initial="initial" animate={controls}/>
    </motion.svg>);
});

const TrendingUp = React.forwardRef(function TrendingUp(props, ref) {
    return <IconWrapper icon={IconComponent} {...props} iconRef={ref}/>;
});

export { animations, TrendingUp, TrendingUp as TrendingUpIcon, };

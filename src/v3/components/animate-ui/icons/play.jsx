'use client';

import * as React from 'react';
import { motion } from 'motion/react';

import { getVariants, useAnimateIconContext, IconWrapper, } from '@/v3/vendor/animate-ui/icons';

const animations = {
    default: {
        polygon: {
            initial: {
                x: 0,
                transition: { duration: 0.3, ease: 'easeInOut' },
            },
            animate: {
                x: 3,
                transition: { duration: 0.3, ease: 'easeInOut' },
            },
        },
    },
    'default-loop': {
        polygon: {
            initial: {
                x: 0,
                transition: { duration: 0.6, ease: 'easeInOut' },
            },
            animate: {
                x: [0, 3, 0],
                transition: { duration: 0.6, ease: 'easeInOut' },
            },
        },
    },
};

const IconComponent = React.forwardRef(function IconComponent({ size, ...props }, ref) {
    const { controls } = useAnimateIconContext();
    const variants = getVariants(animations);

    return (<motion.svg ref={ref} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <motion.polygon points="6 3 20 12 6 21 6 3" variants={variants.polygon} initial="initial" animate={controls}/>
    </motion.svg>);
});

const Play = React.forwardRef(function Play(props, ref) {
    return <IconWrapper icon={IconComponent} {...props} iconRef={ref}/>;
});

export { animations, Play, Play as PlayIcon, };

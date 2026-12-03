'use client';

import * as React from 'react';
import { motion } from 'motion/react';

import { getVariants, useAnimateIconContext, IconWrapper, } from '@/v3/vendor/animate-ui/icons';

const animations = {
    default: {
        circle1: {},
        circle2: {},
        path: {
            initial: {
                opacity: 1,
                pathLength: 1,
            },
            animate: {
                opacity: [0, 1],
                pathLength: [0.05, 1],
                transition: {
                    duration: 0.8,
                    ease: 'easeInOut',
                    opacity: {
                        duration: 0.01,
                    },
                },
            },
        },
    },
    'default-loop': {
        circle1: {},
        circle2: {},
        path: {
            initial: {
                opacity: 1,
                pathLength: 1,
            },
            animate: {
                opacity: [1, 0, 1],
                pathLength: [1, 0.05, 1],
                transition: {
                    duration: 1.6,
                    ease: 'easeInOut',
                    opacity: {
                        duration: 0.01,
                    },
                },
            },
        },
    },
};

const IconComponent = React.forwardRef(function IconComponent({ size, ...props }, ref) {
    const { controls } = useAnimateIconContext();
    const variants = getVariants(animations);

    return (<motion.svg ref={ref} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <motion.circle cx="6" cy="19" r="3" variants={variants.circle1} initial="initial" animate={controls}/>
      <motion.path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" variants={variants.path} initial="initial" animate={controls}/>
      <motion.circle cx="18" cy="5" r="3" variants={variants.circle2} initial="initial" animate={controls}/>
    </motion.svg>);
});

const Route = React.forwardRef(function Route(props, ref) {
    return <IconWrapper icon={IconComponent} {...props} iconRef={ref}/>;
});

export { animations, Route, Route as RouteIcon, };

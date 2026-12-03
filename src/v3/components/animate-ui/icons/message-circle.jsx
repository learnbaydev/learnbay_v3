'use client';

import * as React from 'react';
import { motion } from 'motion/react';

import { getVariants, useAnimateIconContext, IconWrapper, } from '@/v3/vendor/animate-ui/icons';

const animations = {
    default: {
        path: {
            initial: {
                rotate: 0,
            },
            animate: {
                transformOrigin: 'bottom left',
                rotate: [0, 8, -8, 2, 0],
                transition: {
                    ease: 'easeInOut',
                    duration: 0.8,
                    times: [0, 0.4, 0.6, 0.8, 1],
                },
            },
        },
    },
};

const IconComponent = React.forwardRef(function IconComponent({ size, ...props }, ref) {
    const { controls } = useAnimateIconContext();
    const variants = getVariants(animations);

    return (<motion.svg ref={ref} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <motion.path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" variants={variants.path} initial="initial" animate={controls}/>
    </motion.svg>);
});

const MessageCircle = React.forwardRef(function MessageCircle(props, ref) {
    return <IconWrapper icon={IconComponent} {...props} iconRef={ref}/>;
});

export { animations, MessageCircle, MessageCircle as MessageCircleIcon, };

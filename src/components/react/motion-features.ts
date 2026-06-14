// Code-split target for LazyMotion: the DOM animation/gesture/layout features
// load as a separate async chunk instead of bloating the initial bundle.
import { domMax } from 'motion/react';

export default domMax;

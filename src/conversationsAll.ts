import type{Conv}from './conversationTypes';
import{atheismConvs}from './conversationsAtheism';
import{naturalismConvs}from './conversationsNaturalism';
import{agnosticismConvs}from './conversationsAgnosticism';
export const conversations:Conv[]=[...atheismConvs,...naturalismConvs,...agnosticismConvs];

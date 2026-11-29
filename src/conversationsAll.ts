import type{Conv}from './conversationTypes';
import{atheismConvs}from './conversationsAtheism';
import{naturalismConvs}from './conversationsNaturalism';
import{agnosticismConvs}from './conversationsAgnosticism';
import{relativismConvs}from './conversationsRelativism';
import{nihilismConvs}from './conversationsNihilism';
import{humanismConvs}from './conversationsHumanism';
export const conversations:Conv[]=[...atheismConvs,...naturalismConvs,...agnosticismConvs,...relativismConvs,...nihilismConvs,...humanismConvs];

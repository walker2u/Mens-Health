import React from 'react';
import { Text, View } from 'react-native';

export const Card = ({ children, ...props }: any) => <View {...props}><Text style={{color: '#fff'}}>Card</Text></View>;

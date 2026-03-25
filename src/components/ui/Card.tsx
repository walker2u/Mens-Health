import React from 'react';
import { View, Text } from 'react-native';

export const Card = ({ children, ...props }: any) => <View {...props}><Text style={{color: '#fff'}}>Card</Text></View>;

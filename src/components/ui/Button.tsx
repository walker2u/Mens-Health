import React from 'react';
import { View, Text } from 'react-native';

export const Button = ({ children, ...props }: any) => <View {...props}><Text style={{color: '#fff'}}>Button</Text></View>;

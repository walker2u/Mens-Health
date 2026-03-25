import React from 'react';
import { View, Text } from 'react-native';

export const Typography = ({ children, ...props }: any) => <View {...props}><Text style={{color: '#fff'}}>Typography</Text></View>;

import React, { useState } from 'react';
import { FlatList, Image,Button,View, Text, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getProducts,deleteProduct } from '../database/db';

export default function FavoritesScreen()
{
    const [product, setProduct] = useState([]);

    useFocusEffect(
        React.useCallback(() => 
            {
                const loadData = async () => {
                const data = await getProducts();
                setProduct(data);
            };
        loadData();
        
        },   [])
    );

    const refresh = async () => {
        const data = await getProducts();
        setProduct(data);
    };

    const handleDelete = async (id) =>
    {
        Alert.alert(
            `Confirm Delete`,
            'Are you sure you want to remove this product?',
            [
                { text: 'Cancel', style: 'cancel'},
                { text: 'Delete', style: 'destructive', onPress: async() => {
                    await deleteProduct(id);
                    await refresh();
                }},
            ]
        )
    }

    return (
        <FlatList
            data={product}
            ListEmptyComponent={() => (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 }}>
                    <Text>No favorite products yet.</Text>
                </View>
            )}
            keyExtractor={(item) => String(item.id)}
            renderItem={({item}) => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                <Image source={{ uri: item.image}} style={{ width: 200, height: 200 }}/>
                <Text>{item.title}</Text>
                <Text>{item.price}</Text>
                <Button title='Delete Product' onPress={() => handleDelete(item.id)} color="#c40d0d" />
            </View>
        )}/>
    );
}

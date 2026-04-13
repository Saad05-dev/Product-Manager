import { View, Text, Image, Button, FlatList, ActivityIndicator, Alert } from 'react-native';
import { useEffect, useState } from 'react';
import { insertProduct } from '../database/db';


export default function HomeScreen()
{
    const [product, setProduct] = useState([]) ;
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadProducts() 
        {
            try
            {
                const response = await fetch('https://fakestoreapi.com/products');
                const apiProducts = await response.json();
                setProduct(apiProducts);
            } 
            catch(error)
            {
                console.error(error);
            }
            finally
            {
                setLoading(false);
            }
        }
        loadProducts();
    }, []);

    const handleSave = async (item) =>
    {
        try
        {
            await insertProduct(item.id, item.title, item.price, item.image);
            Alert.alert('Success', `"${item.title}" saved to facorites!`);
        }
        catch(error)
        {
            Alert.alert('Error' , 'Product already saved or an error occured.');
        }
    }

    

    if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

    return (

        <FlatList
            data={product}
            keyExtractor={(item) => String(item.id)}
            renderItem={({item}) => (
                <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                    <Image source={{ uri: item.image}} style={{ width: 200, height: 200 }}/>
                    <Text>{item.title}</Text>
                    <Text>{item.price}</Text>
                    <Button title='Save Product' onPress={() => handleSave(item)} color="#09660e" />
                </View>
            )}
        />
    );
}
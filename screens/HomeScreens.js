import { View, Text, Image, Button, FlatList, ActivityIndicator, Alert } from 'react-native';
import { useEffect, useState } from 'react';
import { insertProduct,getProducts,deleteProduct  } from '../database/db';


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

                for(const item of apiProducts)
                {
                    await insertProduct(item.id, item.title, item.price, item.image);
                }

                const data = await getProducts();
                setProduct(data); 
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

    const refresh = async () => {
        const data = await getProducts();
        setProduct(data);
    };

    const handleInsert = async (id, title, price, image) => {
        await insertProduct(id, title, price, image);
        setText('');
        await refresh();
    }

    const handleDelete = async (id) => {
        await deleteProduct(id);
        await refresh();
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
                <View>
                    <Image source={{ uri: item.image}} style={{ width: 200, height: 200 }}/>
                    <Text>{item.title}</Text>
                    <Text>{item.price}</Text>
                    <Button title='Save Product' onPress={() => Alert.alert('Button Pressed')} color="#841584" />
                </View>
            )}
        />
    );
}
import { useEffect, useState } from "react";
import { View, Text, Image, Button } from "react-native";
import { getProductById } from "../api/productApi";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { addFav } from "../store/favouritesSlice";

export default function ProductDetailScreen({ route }) {
  const { id } = route.params;
  const [product, setProduct] = useState({});
  const dispatch = useDispatch();

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    const res = await getProductById(id);
    setProduct(res.data);
  };

  return (
    <View>
      <Image source={{ uri: product.thumbnail }} style={{ height: 200 }} />
      <Text>{product.title}</Text>
      <Text>{product.description}</Text>
      <Text>₹{product.price}</Text>

      <Button
        title="Add to Cart"
        onPress={() => dispatch(addToCart(product))}
      />
      <Button title="Add to Fav" onPress={() => dispatch(addFav(product))} />
    </View>
  );
}

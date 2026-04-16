import { useSelector, useDispatch } from "react-redux";
import { View, Text, Button } from "react-native";
import { removeFromCart } from "../store/cartSlice";

export default function CartScreen() {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <View>
      {cart.map((item) => (
        <View key={item.id}>
          <Text>{item.title}</Text>
          <Text>Qty: {item.quantity}</Text>
          <Button
            title="Remove"
            onPress={() => dispatch(removeFromCart(item.id))}
          />
        </View>
      ))}
    </View>
  );
}

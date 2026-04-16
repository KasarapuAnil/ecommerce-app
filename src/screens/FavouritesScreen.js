import { useSelector, useDispatch } from "react-redux";
import { View, Text, Button } from "react-native";
import { removeFav } from "../store/favouritesSlice";

export default function FavouritesScreen() {
  const favs = useSelector((state) => state.favourites.items);
  const dispatch = useDispatch();

  return (
    <View>
      {favs.map((item) => (
        <View key={item.id}>
          <Text>{item.title}</Text>
          <Button title="Remove" onPress={() => dispatch(removeFav(item.id))} />
        </View>
      ))}
    </View>
  );
}

import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { style } from "./styles";
import { AntDesign, FontAwesome, Entypo, MaterialIcons } from "@expo/vector-icons";
import { themas } from "../../global/themes";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";

export default function CustomTabBar({ state, navigation }: BottomTabBarProps) {

  function go(screen: string) {
    navigation.navigate(screen);
  }

  return (
    <View style={style.tabArea}>

     
      <TouchableOpacity
        style={style.tabItem}
        onPress={() => go("List")}
      >
        <AntDesign
          name="bars"
          size={32}
          color={themas.colors.primary}
          style={{
            opacity: state.index === 0 ? 1 : 0.3
          }}
        />
      </TouchableOpacity>

   
      <TouchableOpacity
        style={style.tabItemButton}
        activeOpacity={0.8}
        onPress={() => go("User")} 
      >
        <View style={{ position: "absolute", top: 10 }}>
          <Entypo name="plus" size={38} color="#FFF" />
        </View>
        <View style={{ position: "absolute", bottom: 10 }}>
          <MaterialIcons name="edit" size={26} color="#FFF" />
        </View>
      </TouchableOpacity>

     
      <TouchableOpacity
        style={style.tabItem}
        onPress={() => go("User")}
      >
        <FontAwesome
          name="user"
          size={32}
          color={themas.colors.primary}
          style={{
            opacity: state.index === 1 ? 1 : 0.3
          }}
        />
      </TouchableOpacity>

    </View>
  );
}

import { View, Text, Image, SafeAreaView, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from "@expo/vector-icons";

const App = () => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                <Image
                    style={styles.avatar}
                    source={{ uri: 'https://grinvich-cinema.ru/upload/iblock/fb7/xme9dwknnd9g5u9obblk8yto007jkjl4.webp' }}
                />
                <View style={styles.textContainer}>
                    <Text style={styles.name}>Stitch</Text>
                    <Text style={styles.title}>Эксперимент 626</Text>
                    <Text style={styles.bio}>
                        Люблю космические полеты, хаос и семью. Специализируюсь на создании проблем и их героическом решении.
                    </Text>
                </View>
                <View style={styles.skills}>
                    <View style={styles.boxSkill}><Text style={styles.textSkill}>Беспредел</Text></View>
                    <View style={styles.boxSkill}><Text style={styles.textSkill}>Охана</Text></View>
                    <View style={styles.boxSkill}><Text style={styles.textSkill}>Неуязвимость</Text></View>
                </View>
                <View style={styles.boxBtn}>
                    <Pressable style={styles.subBtn}>
                        <Text style={styles.txtBtn}>Позвать на помощь</Text>
                    </Pressable>
                </View>
            </View>
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({
    boxSkill: {
        borderRadius: 10,
        backgroundColor: '#63BBC6',
        paddingVertical: 5,
        paddingHorizontal: 10,
    },
    txtBtn: {
        fontWeight: 500,
        color: '#ffffff',
    },
    subBtn: {
        borderRadius: 10,
        marginTop: 20,
        backgroundColor: '#EBA9A0',
        paddingVertical: 10,
        paddingHorizontal: 10,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 15,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 5,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 16
    },
    name: {
        textAlign: 'center',
        marginLeft: 5,
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4
    },
    title: {
        textAlign: 'center',
        marginLeft: 5,
        fontSize: 16,
        color: '#EBA9A0',
        marginBottom: 8
    },
    bio: {
        fontSize: 14,
        color: '#888',
        textAlign: 'center'
    },
    skills: {
        paddingTop: 10,
        width: 'auto',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 20,
    },
    textSkill: {
        fontSize: 14,
        fontWeight: 600,
        color: '#FFFCFB'
    }
});
export default App;
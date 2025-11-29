import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

const NewsListScreen = ({ navigation }) => {
    const newsData = [
        {
            id: '1',
            title: 'Кто выиграл турнир в Риме',
            content: 'После тяжелой травмы Ига Швентек выиграла турнир в Риме...',
            date: '21 мая 2025',
            author: 'Пресс-служба RFET'
        },
        {
            id: '2',
            title: 'Новые правила тенниса',
            content: 'Новые правила теннисных турниров вступят в силу 25 октября 2026 года...',
            date: '20 мая 2025',
            author: 'ATP/WTA Тур'
        },
        {
            id: '3',
            title: 'Травма Карлоса Алькараса: подробности',
            content: 'Карлосу Алькарасу стало плохо прямо в середине матча, он трижды вызывал физиотерапевта...',
            date: '19 мая 2025',
            author: 'Международная Федерация Тенниса'
        },
        {
            id: '4',
            title: 'Лучшие ракетки сезона для любителей',
            content: 'В каких турнирах лучше участвовать начинающим любителям...',
            date: '15 мая 2025',
            author: 'Медицинский обозреватель'
        },
    ];
    const renderNewsItem = ({ item }) => (
        <TouchableOpacity
            style={StyleSheet.newsItem}
            onPress={() => navigation.navigate('NewsDetail', {
                id: item.id,
                title: item.title,
                content: item.content,
                date: item.date,
                author: item.author
            })}
        >
            <View style={styles.newsContent}>
                <Text style={styles.newsTitle}>{item.title}</Text>
                <Text style={styles.newsDate}>{item.date}</Text>
                <Text style={styles.newsAuthor}>{item.author}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={newsData}
                renderItem={renderNewsItem}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    newsContent: {
        flex: 1,
    },
    newsTitle: {
        fontsize: 15,
        fontWeight: '600',
        color: '#lalala',
        marginBottom: 4,
    },
    newsDate: {
        fontsize: 12,
        color: '#666',
        marginBottom: 4,
    },
    newsAuthor: {
        fontsize: 12,
        color: '2',
        fontWeight: '500',
    },
    separator: {
        height: 1,
        backgroundColor: '#f0f0f0',
    },
});

export default NewsListScreen;
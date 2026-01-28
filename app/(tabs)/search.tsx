import { View, Text, Image, FlatList, ActivityIndicator} from 'react-native'
import React from 'react'
import { images } from '@/constants/images'
import { fetchMovies } from '@/services/api';
import useFetch from '@/services/useFetch';
import { useRouter } from "expo-router";
import MovieCard from '../components/moviecard';
import { icons } from '@/constants/icons';
import SearchBar from '../components/searchbar';


const Search = () => {

  const router = useRouter();
  
  const {
        data: movies, 
        loading, 
        error,} = useFetch(() => fetchMovies({
        query: ''})); 


  return (
    <View className='flex-1 bg-primary'>
      <Image source={images.bg} className="absolute w-full  z-0"/>
      <FlatList 
        data={movies?.results || []}
        // scrollEnabled={false}
        renderItem={({item}) => (
          <MovieCard {...item}/>
        )}
        keyExtractor={(item) => item.id.toString()}
        className="px-5"
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: 'center', 
          gap: 14,
          marginVertical: 16,
          paddingRight: 5,
          marginBottom: 15}}  
          contentContainerStyle={{ paddingBottom: 100 }}
          ListHeaderComponent={
            <>
              <View className="w-full flex-row justify-center mt-20 items-center">
                <Image source={icons.logo} className="w-12 h-10 mx-auto"/>
              </View>
              <View className='my-5'>
                <SearchBar placeholder='Search Movies'/>
              </View>

              {loading && (<ActivityIndicator size="large" color="#0000ff" className="my-3"/>)}
              {error && (<Text className="text-red-500 px-5 my-3">Error: {error.message}</Text>)}
              {/* {!loading &&! error && searchQuery.trim() && movies?.length! > 0 && (
                <Text className="text-xl text-white font-bold">
                  Search Results for{" "}
                  <Text className="text-accent">{searchQuery}</Text>
                </Text>
              )} */}
            </>
          }
          />
    </View>
  )
}

export default Search
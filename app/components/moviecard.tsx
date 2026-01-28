import { View, Text, TouchableOpacity, Image} from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { icons } from '@/constants/icons'

const MovieCard = ({id,poster_path, title, vote_average, release_date}: Movie) => {

    // Debug: voir exactement ce qu'on reçoit
  // console.log('🎬 MovieCard data:', { 
  //   id, 
  //   title, 
  //   release_date, 
  //   release_date_type: typeof release_date 
  // });
  
  return (
    <Link href={`/movies/${id}` as any} asChild>
      <TouchableOpacity className='w-[30%]'>
        <Image 
        source={{
          uri: poster_path ?
          `https://image.tmdb.org/t/p/w500${poster_path}`
          :'https://placehold.co/600x400/1a1/fffff.png' 
          }}
          className="w-32 h-52 rounded-lg"
          resizeMode='cover'
          />
        <Text className="text-sm text-white font-bold mt-2" numberOfLines={1}>{title}</Text>
        <View className='flex-row items-center justify-start gap-x-1'>
          <Image source={icons.star} className='size-4'/>
          <Text className='text-xs text-white font-bold uppercase'>{Math.round(vote_average * 10) / 10}</Text>
        </View>

        <View className="flex-row items-center justify-between">
          <Text className='text-xs text-gray-600 font-medium mt-1'>
            {release_date?.split('-')[0] || 'Unknown'} 
          </Text>
          {/* <Text className='text-xs text-gray-600 font-medium mt-1'>
            Movie
          </Text> */}
        </View>
      </TouchableOpacity>

    </Link>
  )
}

export default MovieCard
#!/bin/bash
set -e
echo "Download curated Pexels and Burst images into public/images/*"
mkdir -p public/images/{women,men,kids,sale,banners,promos,new,fav,hero}

# Note: these URLs are examples; if any 403 occurs, open the source page and get the high-res link.
# WOMEN (examples)
curl -L -o public/images/women/women1.jpg "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/women/women2.jpg "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/women/women3.jpg "https://burst.shopifycdn.com/photos/beautiful-dress.jpg" || true
curl -L -o public/images/women/women4.jpg "https://images.pexels.com/photos/3755768/pexels-photo-3755768.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/women/women5.jpg "https://images.pexels.com/photos/1542083/pexels-photo-1542083.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/women/women6.jpg "https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/women/women7.jpg "https://images.pexels.com/photos/2983467/pexels-photo-2983467.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/women/women8.jpg "https://images.pexels.com/photos/2983463/pexels-photo-2983463.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"

# MEN (examples)
curl -L -o public/images/men/men1.jpg "https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/men/men2.jpg "https://images.pexels.com/photos/821742/pexels-photo-821742.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/men/men3.jpg "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/men/men4.jpg "https://burst.shopifycdn.com/photos/mens-jacket.jpg" || true
curl -L -o public/images/men/men5.jpg "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/men/men6.jpg "https://images.pexels.com/photos/428339/pexels-photo-428339.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/men/men7.jpg "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/men/men8.jpg "https://images.pexels.com/photos/2983462/pexels-photo-2983462.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"

# KIDS (examples)
curl -L -o public/images/kids/kids1.jpg "https://images.pexels.com/photos/366143/pexels-photo-366143.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/kids/kids2.jpg "https://images.pexels.com/photos/366116/pexels-photo-366116.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/kids/kids3.jpg "https://burst.shopifycdn.com/photos/kids-toy.jpg" || true
curl -L -o public/images/kids/kids4.jpg "https://images.pexels.com/photos/366132/pexels-photo-366132.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/kids/kids5.jpg "https://images.pexels.com/photos/374089/pexels-photo-374089.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/kids/kids6.jpg "https://images.pexels.com/photos/1183267/pexels-photo-1183267.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/kids/kids7.jpg "https://images.pexels.com/photos/1307694/pexels-photo-1307694.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/kids/kids8.jpg "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"

# SALE (examples)
curl -L -o public/images/sale/sale1.jpg "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/sale/sale2.jpg "https://images.pexels.com/photos/821742/pexels-photo-821742.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/sale/sale3.jpg "https://burst.shopifycdn.com/photos/clearance-bag.jpg" || true
curl -L -o public/images/sale/sale4.jpg "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/sale/sale5.jpg "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/sale/sale6.jpg "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/sale/sale7.jpg "https://images.pexels.com/photos/1307694/pexels-photo-1307694.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/sale/sale8.jpg "https://images.pexels.com/photos/1183267/pexels-photo-1183267.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"

# banners/promos/new/fav/hero
curl -L -o public/images/banners/banner1.jpg "https://images.pexels.com/photos/1520973/pexels-photo-1520973.jpeg?auto=compress&cs=tinysrgb&h=2000&w=3000"
curl -L -o public/images/banners/banner2.jpg "https://images.pexels.com/photos/3755768/pexels-photo-3755768.jpeg?auto=compress&cs=tinysrgb&h=2000&w=3000"
curl -L -o public/images/banners/banner3.jpg "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&h=2000&w=3000"
curl -L -o public/images/promos/promo1.jpg "https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/promos/promo2.jpg "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"

curl -L -o public/images/new/new1.jpg "https://images.pexels.com/photos/1542083/pexels-photo-1542083.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/new/new2.jpg "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/new/new3.jpg "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
curl -L -o public/images/fav/fav1.jpg "https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800"
curl -L -o public/images/hero/hero.jpg "https://images.pexels.com/photos/1520973/pexels-photo-1520973.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"

echo "Completed. Run this script locally to replace placeholders with Pexels/Burst images."

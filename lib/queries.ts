export const HOME_QUERY = `
*[_type=="page" && slug.current=="home"][0]{
  title,
  sections[]{
    ...,

    image{
      asset->{
        url
      }
    },

    items[]{
      ...,
      image{
        asset->{
          url
        }
      }
    },

    members[]{
      ...,
      image{
        asset->{
          url
        }
      }
    }
  }
}
`;
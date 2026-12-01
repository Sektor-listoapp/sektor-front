import { gql } from "@apollo/client";

// Full public list (same one the app uses). homeNews only returns the latest 4.
export const NEWS_LIST_QUERY = gql`
  fragment NewsListFields on NewsType {
    id
    title
    description
    photoUrl
    videoUrl
    date
    time
    type
    uploadedBy
    authorName
    visibility
  }

  query newsAndInterviewsList {
    newsAndInterviewsList {
      news {
        ...NewsListFields
      }
      interviews {
        ...NewsListFields
      }
    }
  }
`;

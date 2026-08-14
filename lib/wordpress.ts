const WORDPRESS_GRAPHQL_URL = process.env.WORDPRESS_GRAPHQL_URL;

if (!WORDPRESS_GRAPHQL_URL) {
  throw new Error("WORDPRESS_GRAPHQL_URL is not defined");
}

export const PRODUCTS_QUERY = `
  query {
    products(first: 10) {
      nodes {
        databaseId
        name
        slug

        image {
          sourceUrl
          altText
        }

        ... on SimpleProduct {
          price
          regularPrice
          salePrice
          stockStatus
        }
      }
    }
  }
`;

export async function getProducts() {
  const response = await fetch(WORDPRESS_GRAPHQL_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      query: PRODUCTS_QUERY,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to connect to WordPress GraphQL");
  }

  const result = await response.json();

  if (result.errors) {
    console.error(result.errors);
    throw new Error("WordPress GraphQL returned an error");
  }

  return result.data.products.nodes;
}


export async function getProductBySlug(slug: string) {
  const query = `
    query GetProductBySlug($slug: ID!) {
      product(id: $slug, idType: SLUG) {
        databaseId
        name
        slug
        description
        shortDescription

        image {
          sourceUrl
          altText
        }

        ... on SimpleProduct {
          price
          regularPrice
          salePrice
          stockStatus
        }
      }
    }
  `;

  const response = await fetch(WORDPRESS_GRAPHQL_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      query,
      variables: {
        slug,
      },
    }),

    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to connect to WordPress GraphQL");
  }

  const result = await response.json();

  if (result.errors) {
    console.error(result.errors);
    throw new Error("WordPress GraphQL returned an error");
  }

  return result.data.product;
}
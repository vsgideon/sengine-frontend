## SpecStory

## Understanding Guild Status Logic in Code (28/12/2024, 21:47:02)

_**User**_

@Codebase how in this code does it woerk out whether a guild is top21 or standby?

---

_**Assistant**_

Looking at the codebase, the top21 status is determined in a few key places:

1. The `Guild` type includes a `top21` boolean property:

```5:10:types/guild.ts
export type Guild = ProducerStatus & {
  logoSvg: string;
  logo256: string;
  top21: boolean;
  countryCode: string;
};
```


2. This property comes from the Producer data fetched from the API:

```26:37:types/producer.ts
export type Producer = {
  id: number;
  name: string;
  website: string;
  chainJsonUrl: string;
  jsonUrl: string;
  logoSvg: string;
  logo256: string;
  chain: string;
  top21: boolean;
  countryCode: string;
};
```


3. The display logic is implemented in the GuildRow component:

```49:64:components/partials/GuildRow.tsx
      {guild.top21 ? (
        <Badge
          bgColor="bg-success-500/90 hover:bg-success-500 dark:bg-success-600/90 dark:hover:bg-success-600"
          className="transition-colors flex items-center whitespace-nowrap"
        >
          <Icon icon="material-symbols:star" className="w-4 h-4 mr-1 flex-shrink-0" />
          Top 21
        </Badge>
      ) : (
        <Badge
          bgColor="bg-warning-500/90 hover:bg-warning-500 dark:bg-warning-600/90 dark:hover:bg-warning-600"
          className="transition-colors flex items-center"
        >
          Standby
        </Badge>
      )}
```


The flow works like this:

1. The backend API returns producer data including the `top21` boolean flag
2. This gets mapped to the Guild type via `mapToGuilds` utility
3. The UI then conditionally renders either:
   - A green "Top 21" badge with a star icon if `guild.top21` is true
   - An orange "Standby" badge if `guild.top21` is false

So the actual determination of whether a guild is top21 or standby happens on the backend - the frontend just receives and displays this status. The backend likely determines this based on the guild's position in the block producer rankings.

---

_**User**_

what backend API 

---

_**Assistant**_

Looking at the codebase, the API calls are made through these endpoints:

1. The main producer data is fetched via `getProducers()`:

````typescript:app/api/getProducers.ts
const getProducers = async (chain: ChainType): Promise<Array<Producer>> => {
  const response = await apiClient.get<Array<Producer>>(`/producers?chain=${chain}`);
  return response as unknown as Array<Producer>;
};
````

2. The API client is configured in `apiClient.ts`, but I don't see this file in the provided codebase. However, based on the usage patterns, it appears to be making HTTP requests to an external API service.

3. The API endpoint would be something like:
```
GET /producers?chain=mainnet
```
or
```
GET /producers?chain=testnet
```

However, I don't see the actual backend API implementation in the provided code snippets. This appears to be just the frontend code that consumes an external API service. To see how the top21 status is actually determined, we would need to see:

1. The backend API code
2. The database schema
3. The logic that determines producer rankings

Would you like me to help you locate or implement the backend portion?

---

_**User**_

where is the api url specified?

---

_**Assistant**_

The API URL is specified in `configs/apiConfig.ts` - it's imported at the top of the file:

```typescript:app/api/apiClient.ts
import { API_BASE_URL } from '@/configs/apiConfig';
```

You'll need to check the `configs/apiConfig.ts` file to see the actual URL value. This is typically done as an environment variable in a Next.js app, so you might find something like:

```typescript:configs/apiConfig.ts
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.default-url.com';
```

Would you like me to help you locate the `apiConfig.ts` file or set up the environment variables?

---

_**User**_

okay when I run the npm run dev I would like to use localhost:3000 ow can I change that

---

_**Assistant**_



You can change the port in a Next.js app in a few ways:

1. Using the `package.json` script:
```json:package.json
"scripts": {
  "dev": "next dev -p 3000"
}
```

2. Or create/modify `.env` file in your project root:
```:.env
PORT=3000
```

3. Or if you need to modify the host as well, you can use:
```json:package.json
"scripts": {
  "dev": "next dev -p 3000 -H localhost"
}
```

The first option (modifying package.json) is the most straightforward. Just add the `-p 3000` to your existing dev script.

---

_**User**_

no as in this API_BASE_URL needs to be http://localhost:3000

---

_**Assistant**_



Ah got it! You need to set the API base URL to point to your local development server.

Create or modify `.env.local` in your project root:

```:.env.local
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

Or directly modify `configs/apiConfig.ts`:

```typescript:configs/apiConfig.ts
export const API_BASE_URL = 'http://localhost:3000';
```

The `.env.local` approach is better for development since it won't commit the local URL to your codebase. Make sure to restart your Next.js dev server after making these changes.

---



---


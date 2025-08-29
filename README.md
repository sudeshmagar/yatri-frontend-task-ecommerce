# Yatri Frontend Task - E-commerce

This is a Next.js e-commerce application built with TypeScript, Tailwind CSS + Shadcn, and NextAuth.js for authentication. It
features product listing, product details, user authentication via Google and GitHub, and a shopping cart.

1. **Clone the repository:**

    ```bash
    git clone https://github.com/sudeshmagar/yatri-frontend-task-ecommerce.git
    cd yatri-frontend-task-ecommerce
    ```

2. **Install the dependencies:**
    ```bash
    npm install
    # or
    yarn
    # or
    pnpm install
    # or
    bun install
    ```

3. **Run the development server:**
    ```bash
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    # or
    bun dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.<br/><br/>

4. **Add `.env` or `.env.local` file to the root of your project and add these environment variables:**
    
    ```
    NEXTAUTH_URL=http://localhost:3000 or your deployed URL
    AUTH_SECRET=your-secret
    
    GOOGLE_CLIENT_ID=your-google-client-id
    GOOGLE_CLIENT_SECRET=your-google-client-secret
    
    GITHUB_ID=your-github-client-id
    GITHUB_SECRET=your-github-client-secret
    ```
    
    You can generate a random string for `AUTH_SECRET` using the following command:
    
    ```openssl rand -base64 32```
    or
    ```npx auth secret```
    
    Get Google OAuth credentials from [Google Developer Console](https://console.developers.google.com/) and GitHub OAuth
    credentials from [GitHub Developer Settings](https://github.com/settings/developers).
    <br /><br />
5. **To build the application for production:**

```bash
npm run build
# or
yarn build
# or
pnpm build
# or
bun build
```
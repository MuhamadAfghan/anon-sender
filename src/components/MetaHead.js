import Head from "next/head"
export default function MetaHead({title = '', description = '', image = '', url = ''}) {
    return(
        <Head>
            <title>AMS | {title} </title>
            <meta
                name="description"
                content={description}
            />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content="image" />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={image} />
            <meta property="twitter:card" content={description} />
            <meta property="twitter:site" content={url} />
            <meta property="twitter:creator" content="Muhamad Afghan" />
        </Head>
    )
}
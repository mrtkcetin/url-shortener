import { useEffect, useState } from "react";
import { request } from "../api/client";

const api_url = import.meta.env.VITE_API_URL;

export default function Dashboard({onLogout}) {

    const [links, setLinks] = useState([]);
    const [original, setOriginal] = useState("");

    const [error,   setError]     = useState("");
    const [loading, setLoading]   = useState(false);

    const [copiedID, setCopiedID] = useState(null);

    async function getLinks() {
        try {
            const res = await request("/api/links");
            setLinks(res);
        } catch (err) {
            if (err.status === 401) onLogout();
        };
    };

    useEffect(() => {
        getLinks();
    }, []);

    async function handleLinkCreate(event) {
        event.preventDefault();

        setError("");
        setLoading(true);
        
        try {
            await request("/api/links", {method:"POST", body:{original_url: original}});
            setOriginal("");
            setError("Link Created");
            await getLinks();
        } catch (err) {
            if (err.status === 401) onLogout();
            setError(err.message);
        } finally {
            setLoading(false);
        };
    };

    async function handleLinkDelete(event, id) {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            await request("/api/links/"+id, {method:"DELETE"});
            setError("Link Deleted");
            setLinks(links.filter((link) => link.id !== id));
        } catch (err) {
            if (err.status === 401) onLogout();
            setError(err.message);
        } finally {
            setLoading(false);
        };
    };

    async function handleLinkCopy(event, link) {
        event.preventDefault();

        try {
            await navigator.clipboard.writeText(api_url + "/" + link.short_code);
            setCopiedID(link.id);
            setTimeout(() => {
                setCopiedID(null);
            }, 1000);
        } catch (err) {
            return false;
        };
    };

    return (
        <>
            <h5 className="center" style={{marginTop: 40+"px", textAlign:"center"}}> Welcome <u>{localStorage.getItem("username")}</u>, click here for <a onClick={() => onLogout()} style={{cursor:"pointer"}}>LOGOUT</a></h5>
            <div className="grid">
                <article>
                    <h2>Link Create</h2>
                    <form onSubmit={handleLinkCreate}>
                        {error && <small>{error}</small>}
                        <input name="original_url" type="text" placeholder="URL to be shortened (Original)" autoComplete="off" value={original} onChange={(event) => setOriginal(event.target.value)}></input>
                        <button type="submit" disabled={loading}>Create Short Link</button>
                    </form>
                </article>
            </div>
            <h2>Link List</h2>
            <article>
                {links.length === 0
                ? <h5>You don't have active link(s)</h5>
                : links.map(link => 
                    <fieldset role="group" key={link.id}>
                        <button className="secondary" data-tooltip={copiedID === link.id ? "Short link copied to clipboard" : "Original Link: " + link.original_url} onClick={(event) => handleLinkCopy(event, link)}>{api_url}/{link.short_code}</button>
                        <button className="secondary" style={{cursor:"default"}}>Click Count: {link.click_count}</button>
                        <button disabled={loading} onClick={(event) => handleLinkDelete(event, link.id)}>Delete</button>
                    </fieldset>
                )}
            </article>
        </>
    )
};
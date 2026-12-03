function PostCardExercise({ title, excerpt, author, date}) {
    return (
        <article>
            <h3>{title}</h3>
            <p>{excerpt}</p>
            <p>By {author} on {date}</p>
        </article>
    );
}

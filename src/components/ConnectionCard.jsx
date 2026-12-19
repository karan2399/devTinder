const ConnectionCard = ({ connection }) => {
  const fullName = [connection?.firstName, connection?.lastName]
    .filter(Boolean)
    .join(" ");

  return (
    <article className="card overflow-hidden border border-base-content/10 bg-base-100 shadow-lg transition-shadow hover:shadow-xl">
      {connection?.photoUrl ? (
        <figure className="h-56 bg-base-300">
          <img
            className="h-full w-full object-cover"
            src={connection.photoUrl}
            alt={fullName ? `${fullName}'s profile` : "Connection profile"}
          />
        </figure>
      ) : (
        <div className="flex h-56 items-center justify-center bg-primary/10 text-5xl font-bold text-primary">
          {connection?.firstName?.[0]?.toUpperCase() || "?"}
        </div>
      )}

      <div className="card-body gap-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="card-title text-xl">{fullName || "DevTinder member"}</h2>
            {(connection?.age || connection?.gender) && (
              <p className="mt-1 text-sm capitalize text-base-content/60">
                {[connection.age, connection.gender].filter(Boolean).join(" · ")}
              </p>
            )}
          </div>
          <span className="badge badge-success badge-outline shrink-0">
            Connected
          </span>
        </div>

        {connection?.about && (
          <p className="line-clamp-3 text-sm leading-relaxed text-base-content/70">
            {connection.about}
          </p>
        )}

        {Array.isArray(connection?.skills) && connection.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {connection.skills.map((skill) => (
              <span className="badge badge-outline" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default ConnectionCard;

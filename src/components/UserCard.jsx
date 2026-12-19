const UserCard = ({ user, onAction, actionLoading }) => {
  return (
    <div className="w-full max-w-sm">
      {user && (
        <div className="card overflow-hidden rounded-3xl border border-base-content/10 bg-base-100 shadow-2xl">
          <figure className="h-64 bg-base-300 sm:h-72">
            <img
              className="h-full w-full object-cover"
              src={user.photoUrl}
              alt={`${user.firstName} ${user.lastName}`}
            />
          </figure>
          <div className="card-body gap-3 p-4 sm:p-5">
            <div>
              <h2 className="card-title text-2xl">
                {user.firstName} {user.lastName}
                {user.age && (
                  <span className="ml-1 font-normal text-base-content/60">
                    , {user.age}
                  </span>
                )}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-base-content/70">
              {user.gender}
            </p>
            <p className="text-sm leading-relaxed text-base-content/70">
              {user.about}
            </p>
            <div className="divider my-0" />
            {user.skills.length > 0 && (
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-base-content/50">
                  Skills
                </p>
                <div className="flex flex-wrap gap-2">
                  {user?.skills?.map((skill) => {
                    return <span key={skill}>{skill} </span>;
                  })}
                </div>
              </div>
            )}
            <div className="mt-1 flex justify-center gap-3">
              <button
                className="btn flex-1 rounded-full btn-outline btn-error"
                type="button"
                disabled={actionLoading}
                onClick={() => onAction("ignored")}>
                Ignore
              </button>
              <button
                className="btn flex-1 rounded-full btn-success"
                type="button"
                disabled={actionLoading}
                onClick={() => onAction("interested")}>
                Interested
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserCard;

import { useMemo, useState } from "react";

const initialBlogs = [
  {
    id: "144558",
    title: "gangula_24AUG_Test_BLOG",
    type: "Govcon360Resources-Blogs",
    status: "APPROVED",
    modified: "2026-08-24T04:14:00",
    author: "Portal Admin",
  },
  {
    id: "51338",
    title: "How to Get Seen by Federal Agencies",
    type: "Govcon360Resources-Blogs",
    status: "APPROVED",
    modified: "2026-08-21T08:30:00",
    author: "Portal Admin",
  },
  {
    id: "51989",
    title: "How to Narrow in on Lead Opportunities",
    type: "Govcon360Resources-Blogs",
    status: "APPROVED",
    modified: "2026-07-14T09:14:00",
    author: "Portal Admin",
  },
  {
    id: "51192",
    title: "The 5 Point Qualification Framework",
    type: "Govcon360Resources-Blogs",
    status: "APPROVED",
    modified: "2026-07-14T08:17:00",
    author: "Portal Admin",
  },
];

const formatDate = (value) =>
  new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

const styles = `
.blog-app, .blog-app * {
  box-sizing: border-box;
  font-family: "Inter", sans-serif;
}
.blog-app {
  max-width: 1250px;
  width: calc(100% - 32px);
  margin: 0 auto;
  padding: 0 0 40px;
  background: #fff;
  color: #181d27;
}
.blog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 16px;
}
.blog-header h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  line-height: 26px;
  color: #181d27;
}
.add-blog-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: 0;
  border-radius: 8px;
  border-bottom: 2px solid #f2c600;
  background: #3064e8;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  cursor: pointer;
}
.add-blog-btn:hover, .save-btn:hover { background: #2555cc; }
.plus-icon { font-size: 20px; line-height: 20px; font-weight: 400; }
.blog-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin: 0 0 10px;
}
.entries-control {
  display: flex;
  align-items: center;
  gap: 0;
  color: #59636f;
  font-size: 16px;
}
.entries-control select {
  width: 64px;
  height: 26px;
  margin: 0 10px;
  padding: 4px 8px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  background: #dbeafe;
  color: #1e40af;
  font-size: 16px;
  cursor: pointer;
}
.blog-search {
  width: 248px;
  max-width: 100%;
  height: 34px;
  margin-left: 8px;
  padding: 6px 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  outline: none;
  background: #fff;
  color: #111827;
  font-size: 16px;
}
.blog-search:focus, .form-group input:focus, .form-group select:focus {
  border-color: #3064e8;
  box-shadow: 0 0 0 2px rgba(48,100,232,.12);
}
.blog-search::placeholder { color: #9ca3af; }
.blog-table-wrapper { width: 100%; overflow-x: auto; }
.blog-table {
  width: 100%;
  min-width: 900px;
  border-collapse: collapse;
  table-layout: auto;
}
.blog-table { margin: 0; }
.blog-table thead { background: #e0eeff; }
.blog-table th {
  padding: 8px 26px 8px 10px;
  border-bottom: 1px solid #d4e2f4;
  color: #181d27;
  text-align: left;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 700;
  line-height: 18px;
}
.sort-button {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.sort-button:hover, .sort-button:focus-visible { color: #3064e8; }
.sort-button:focus-visible { outline: 2px solid #3064e8; outline-offset: 3px; }
.blog-table th.actions-heading { cursor: default; }
.sort-icon {
  flex: 0 0 auto;
  color: #b9ccec;
  font-size: 16px;
  line-height: 16px;
}
.sort-icon.active { color: #3064e8; }
.blog-table td {
  padding: 4px 10px;
  color: #181d27;
  white-space: nowrap;
  font-size: 14px;
  line-height: 17px;
}
.blog-table tbody tr:nth-child(odd) { background: #f7f8f9; }
.blog-table tbody tr:nth-child(even) { background: #fff; }
.blog-table tbody tr:hover { background: #deeaff; }
.blog-title-cell { max-width: 360px; }
.blog-title-cell span {
  display: block;
  max-width: 360px;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #181d27;
  font-weight: 600;
  line-height: 17px;
}
.blog-title-cell small {
  display: block;
  margin-top: 0;
  color: #a1a7b3;
  font-size: 12px;
  line-height: 17px;
}
.status-badge {
  display: inline-block;
  margin: 2px 4px 2px 0;
  padding: 2px 4px;
  border: 1px solid;
  border-radius: 2px;
  font-size: 10px;
  font-weight: 600;
  line-height: 10px;
}
.status-badge.approved { border-color: #5aca75; background: #fff; color: #287d3c; }
.status-badge.pending { border-color: #d8aa5c; background: #fff; color: #a36a12; }
.status-badge.draft { border-color: #aeb8c5; background: #fff; color: #657080; }
.actions-cell { text-align: center; }
.edit-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: #181d27;
  cursor: pointer;
}
.edit-btn:hover { color: #3064e8; }
.no-data { padding: 48px 20px !important; color: #777; text-align: center; }
.blog-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 6px;
}
.entries-info { padding-top: 12px; color: #475467; font-size: 14px; line-height: 16px; }
.pagination {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pagination li {
  margin: 0 4px;
  padding: 0 10px;
  border-radius: 4px;
  background: #dbdbdb;
}
.pagination li.current-page-item { background: transparent; }
.pagination button {
  display: block;
  height: 45.33px;
  padding: 10px 15px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: #6b6c7e;
  font-size: 16px;
  line-height: 24px;
  cursor: pointer;
}
.pagination button.current-page {
  border-bottom: 3px solid #f0c500;
  border-color: #3064e8;
  border-bottom-color: #f0c500;
  background: #3064e8;
  color: #fff;
  font-weight: 600;
}
.pagination button:disabled { opacity: .65; cursor: not-allowed; }
.pagination button:not(:disabled):hover:not(.current-page) {
  background: #c9d8f3;
  color: #214fc9;
}
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0,0,0,.48);
}
.blog-modal {
  width: 100%;
  max-width: 448px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 10px 40px rgba(0,0,0,.2);
}
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
.modal-header h3 { margin: 0; font-size: 18px; font-weight: 700; line-height: 28px; }
.modal-close {
  border: 0;
  background: transparent;
  color: #666;
  font-size: 24px;
  cursor: pointer;
}
.form-group { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
.form-group label { color: #334155; font-size: 14px; font-weight: 500; }
.form-group input, .form-group select {
  width: 100%;
  height: 42px;
  padding: 10px 12px;
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  outline: none;
  background: #fff;
  font-size: 14px;
}
.modal-actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 20px; }
.modal-actions button {
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
.cancel-btn { border: 1px solid #cbd0d8; background: #fff; color: #444; }
.save-btn { border: 1px solid #3263e8; background: #3263e8; color: #fff; }
@media (min-width: 640px) {
  .blog-header h2 { font-size: 20px; }
}
@media (max-width: 640px) {
  .blog-toolbar { align-items: stretch; flex-direction: column; }
  .entries-control { align-self: flex-start; }
  .blog-search { width: 100%; }
  .blog-footer { align-items: flex-start; flex-direction: column; }
  .pagination { width: 100%; flex-wrap: wrap; }
  .pagination li:first-child, .pagination li:last-child { flex: 1; }
  .pagination li button { width: 100%; }
}
`;

export default function App() {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({
    key: "modified",
    direction: "desc",
  });
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    type: "Govcon360Resources-Blogs",
    status: "APPROVED",
    author: "Portal Admin",
  });

  const filteredBlogs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return blogs.filter((blog) =>
      [blog.id, blog.title, blog.type, blog.status, blog.author,
        formatDate(blog.modified)]
        .some((value) => String(value).toLowerCase().includes(query))
    );
  }, [blogs, search]);

  const sortedBlogs = useMemo(() => {
    return [...filteredBlogs].sort((a, b) => {
      const first = a[sortConfig.key];
      const second = b[sortConfig.key];
      const comparison = sortConfig.key === "modified"
        ? new Date(first) - new Date(second)
        : String(first).localeCompare(String(second));
      return sortConfig.direction === "asc" ? comparison : -comparison;
    });
  }, [filteredBlogs, sortConfig]);

  const totalPages = Math.ceil(sortedBlogs.length / pageSize);
  const safePage = Math.min(currentPage, Math.max(totalPages, 1));
  const startIndex = (safePage - 1) * pageSize;
  const displayedBlogs = sortedBlogs.slice(startIndex, startIndex + pageSize);
  const firstEntry = sortedBlogs.length ? startIndex + 1 : 0;
  const lastEntry = Math.min(startIndex + pageSize, sortedBlogs.length);

  const handleSort = (key) => {
    setSortConfig((previous) => ({
      key,
      direction: previous.key === key && previous.direction === "asc" ? "desc" : "asc",
    }));
    setCurrentPage(1);
  };

  const openEditModal = (blog) => {
    setEditingBlog(blog);
    setFormData({
      title: blog.title,
      type: blog.type,
      status: blog.status,
      author: blog.author,
    });
    setShowModal(true);
  };

  const handleSave = (event) => {
    event.preventDefault();
    if (!formData.title.trim()) return;

    if (editingBlog) {
      setBlogs((previous) => previous.map((blog) =>
        blog.id === editingBlog.id
          ? { ...blog, ...formData, modified: new Date().toISOString() }
          : blog
      ));
    } else {
      const newBlog = {
        ...formData,
        id: Date.now().toString().slice(-6),
        modified: new Date().toISOString(),
      };
      setBlogs((previous) => [newBlog, ...previous]);
      setCurrentPage(1);
    }
    setShowModal(false);
    setEditingBlog(null);
  };

  const goToPage = (page) =>
    setCurrentPage(Math.max(1, Math.min(page, Math.max(totalPages, 1))));

  const sortIcon = (key) => {
    const active = sortConfig.key === key;
    return (
      <span className={`sort-icon ${active ? "active" : ""}`}>
        {active ? (sortConfig.direction === "asc" ? "↑" : "↓") : "↕"}
      </span>
    );
  };

  return (
    <div className="blog-app">
      <style>{styles}</style>

      <div className="blog-header">
        <h2>GovCon360 Blogs</h2>
        <button className="add-blog-btn" type="button">
          <span className="plus-icon">+</span> Add New Blog
        </button>
      </div>

      <div className="blog-toolbar">
        <div className="entries-control">
          <span>Show</span>
          <select
            value={pageSize}
            onChange={(event) => {
              setPageSize(Number(event.target.value));
              setCurrentPage(1);
            }}
            aria-label="Entries per page"
          >
            {[10, 25, 50, 100].map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
          <span>Entries</span>
        </div>

        <input
          type="search"
          className="blog-search"
          placeholder="Search articles..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setCurrentPage(1);
          }}
          aria-label="Search articles"
        />
      </div>

      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
                {[
                  ["title", "Title"],
                  ["type", "Type"],
                  ["status", "Status"],
                  ["modified", "Modified"],
                  ["author", "Author"],
                ].map(([key, label]) => (
                  <th
                    key={key}
                    aria-sort={
                      sortConfig.key === key
                        ? sortConfig.direction === "asc" ? "ascending" : "descending"
                        : "none"
                    }
                  >
                    <button
                      className="sort-button"
                      type="button"
                      onClick={() => handleSort(key)}
                      aria-label={`Sort by ${label}${
                        sortConfig.key === key
                          ? `, ${sortConfig.direction === "asc" ? "ascending" : "descending"}`
                          : ""
                      }`}
                    >
                      {label} {sortIcon(key)}
                    </button>
                  </th>
                ))}
              <th className="actions-heading">Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayedBlogs.length ? displayedBlogs.map((blog) => (
              <tr key={blog.id}>
                <td className="blog-title-cell">
                  <span>{blog.title}</span>
                  <small>{blog.id}</small>
                </td>
                <td>{blog.type}</td>
                <td>
                  <span className={`status-badge ${
                    blog.status === "APPROVED" ? "approved" :
                    blog.status === "PENDING" ? "pending" : "draft"
                  }`}>{blog.status}</span>
                </td>
                <td>{formatDate(blog.modified)}</td>
                <td>{blog.author}</td>
                <td className="actions-cell">
                  <button
                    className="edit-btn"
                    title="Edit Blog"
                    aria-label={`Edit ${blog.title}`}
                    onClick={() => openEditModal(blog)}
                  >
                    <svg width="22" height="24" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="2"
                      strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.375 2.625a1 1 0 0 1 3 3L12 15l-4 1 1-4Z" />
                    </svg>
                  </button>
                </td>
              </tr>
            )) : (
              <tr><td colSpan="6" className="no-data">No blog articles found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="blog-footer">
        <div className="entries-info">
          Showing {firstEntry} to {lastEntry} of {sortedBlogs.length} entries
        </div>
        <ul className="pagination">
          <li>
            <button disabled={safePage === 1} onClick={() => goToPage(safePage - 1)}>
              Previous
            </button>
          </li>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <li key={page} className={safePage === page ? "current-page-item" : ""}>
              <button
                className={safePage === page ? "current-page" : ""}
                aria-current={safePage === page ? "page" : undefined}
                onClick={() => goToPage(page)}
              >
                {page}
              </button>
            </li>
          ))}
          <li>
            <button disabled={safePage >= totalPages} onClick={() => goToPage(safePage + 1)}>
              Next
            </button>
          </li>
        </ul>
      </div>

      {showModal && (
        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowModal(false);
          }}
        >
          <div className="blog-modal" role="dialog" aria-modal="true"
            aria-labelledby="blog-modal-title">
            <div className="modal-header">
              <h3 id="blog-modal-title">{editingBlog ? "Edit Blog" : "Add New Blog"}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}
                aria-label="Close">×</button>
            </div>

            <form onSubmit={handleSave}>
              <div className="form-group">
                <label htmlFor="blog-title">Blog Title *</label>
                <input id="blog-title" type="text" placeholder="Enter blog title"
                  value={formData.title}
                  onChange={(event) => setFormData({ ...formData, title: event.target.value })}
                  required autoFocus />
              </div>

              <div className="form-group">
                <label htmlFor="blog-type">Blog Type</label>
                <select id="blog-type" value={formData.type}
                  onChange={(event) => setFormData({ ...formData, type: event.target.value })}>
                  <option value="Govcon360Resources-Blogs">Govcon360Resources-Blogs</option>
                  <option value="News">News</option>
                  <option value="Announcements">Announcements</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="blog-status">Status</label>
                <select id="blog-status" value={formData.status}
                  onChange={(event) => setFormData({ ...formData, status: event.target.value })}>
                  <option value="APPROVED">APPROVED</option>
                  <option value="PENDING">PENDING</option>
                  <option value="DRAFT">DRAFT</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="blog-author">Author</label>
                <input id="blog-author" type="text" value={formData.author}
                  onChange={(event) => setFormData({ ...formData, author: event.target.value })} />
              </div>

              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="save-btn">
                  {editingBlog ? "Update Blog" : "Save Blog"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

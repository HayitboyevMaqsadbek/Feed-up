import * as React from "react"
const Close = (props) => (
  <svg
    aria-hidden="true"
    className="fill-current"
    fill="black"
    focusable="false"
    height="1em"
    role="presentation"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    viewBox="0 0 24 24"
    width="1em"
    {...props}
  >
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
)
export default Close

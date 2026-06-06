const isDarkModeOn = () => {
  const darkMode = localStorage.getItem('theme') === 'dark';
  return !!darkMode
}

export default isDarkModeOn;
const DarkModeStatus = () => {
  !!localStorage.getItem('theme') === 'dark' ? true : false;
}
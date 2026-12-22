export async function login(username: string, password: string) {
  const config = useRuntimeConfig();

  return await $fetch(`${config.public.apiBase}/api/token/`, {
    method: "POST",
    body: { username, password },
  });
}

/*
export async function useAuthCookies(username, password) {
    const accessToken = useCookie("access");
    const refreshToken = useCookie("refresh");

    const tokens = await login(username, password);

    //@ts-ignore
    accessToken.value = tokens.access; refreshToken.value = tokens.refresh;
}    
*/
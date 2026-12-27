import * as z from "zod";

export const LoginReqBodyDto = z.object({
  email: z.string().nonempty(),
  password: z.string().nonempty(),
});

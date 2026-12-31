"use client";

export function credentials(form:HTMLFormElement){
  const password=new FormData(form).get("password");
  form.reset();
  return {password};
}

export function StaffAccess({dark=false}:{dark?:boolean}){
  return <label className={`block text-sm font-semibold ${dark?"text-white":"text-forest-900"}`}>
    Staff password
    <input name="password" type="password" required autoComplete="current-password"
      className="block w-full mt-2 rounded-xl p-3 text-base bg-white text-forest-950"/>
  </label>;
}

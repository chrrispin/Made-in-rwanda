import logoBrandColor from "@/app/logoBrandColor.png";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { ListOrderedIcon, MessageSquareText, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import SignupButton from "./SignupButton";
import { Button } from "./ui/button";
import LogoutForm from "./LogoutForm";
import fetchUserSession from "@/actions/fetchUserSession";
import CartLink from "./CartLink";

async function Header() {
  // Use mock user for offline/local mode
  const user = await fetchUserSession() || {
    id: 1,
    name: "Chrispin Ishimwe",
    email: "chrrispin@gmail.com",
  };

  return (
    <header className="w-full bg-white py-4 px-5 md:px-8 flex items-center justify-between text-[#333]">
      <Link href={"/"}>
        <Image
          src={logoBrandColor}
          alt="logo"
          className="w-48 object-contain"
        />
      </Link>

      <div>
        <div className="flex items-center space-x-8">
          {!user ? (
            <>
              {/* Sign in / signup */}
              <HoverCard openDelay={0} closeDelay={0}>
                <HoverCardTrigger className="flex items-center text-[#333] text-sm cursor-pointer gap-x-1.5">
                  <User size={20} />
                  Sign in
                </HoverCardTrigger>
                <HoverCardContent className="space-y-2">
                  <p className="text-[#222] text-sm font-semibold">
                    Welcome to Made in Rwanda!
                  </p>
                  <Button asChild className="rounded-full w-full" size={"sm"}>
                    <Link href={"/login"}>Sign in</Link>
                  </Button>
                </HoverCardContent>
              </HoverCard>
              <SignupButton />
            </>
          ) : (
            <>
              {/* User menu */}
              <HoverCard openDelay={0} closeDelay={0}>
                <HoverCardTrigger className="headerLink">
                  <User size={24} />
                  <span className="hover:text-primary">Hi, {user.name}</span>
                </HoverCardTrigger>
                <HoverCardContent
                  className="mr-16 p-4 overflow-hidden w-80"
                  sideOffset={10}
                >
                  <p className="text-[#222] text-sm font-semibold">
                    {user.name} ({user.email})
                  </p>
                  <hr className="border-[#ddd] w-[90%] mx-auto my-2" />
                  <div className="flex flex-col gap-1">
                    <Link href={"/"} className="headerDropdownLink">
                      My Account
                    </Link>
                    <Link href={"/orders"} className="headerDropdownLink">
                      Orders
                    </Link>
                    <Link href={"/favorites"} className="headerDropdownLink">
                      Favorites
                    </Link>
                  </div>
                  <hr className="border-[#ddd] w-[90%] mx-auto my-2" />
                  <LogoutForm />
                </HoverCardContent>
              </HoverCard>

              {/* Messages */}
              <HoverCard openDelay={0} closeDelay={0}>
                <HoverCardTrigger className="headerLink">
                  <MessageSquareText size={24} />
                  <span className="hover:text-primary">Messages</span>
                </HoverCardTrigger>
              </HoverCard>

              {/* Orders */}
              <HoverCard openDelay={0} closeDelay={0}>
                <HoverCardTrigger className="headerLink">
                  <ListOrderedIcon size={24} />
                  <span className="hover:text-primary">Orders</span>
                </HoverCardTrigger>
              </HoverCard>

              <CartLink />
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;

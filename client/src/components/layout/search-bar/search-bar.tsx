"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const router = useRouter()

  return (
    <form
      className="flex-1 justify-center mx-3 md:ml-16 md:mr-10"
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget)
        router.push(`/search?q=${formData.get("query")}`);
      }}
    >
      <InputGroup className="px-1 mx-4 bg-background rounded-full border-primary text-muted-foreground hover:bg-background xl:max-w-100 ">
        <InputGroupInput placeholder="جستجو" name="query"></InputGroupInput>
        <InputGroupAddon align="inline-end">
          <MagnifyingGlassIcon className="right-3" />
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}

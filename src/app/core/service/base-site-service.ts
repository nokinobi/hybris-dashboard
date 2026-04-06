import { Injectable } from "@angular/core";
import { FieldSet, HttpMethod, OccClient } from "hybris-occ-adapter";
import { BaseSiteListWsDTO } from "../generated/types";

@Injectable({ providedIn: 'root' })
export class BaseSiteService {

    private static basesiteurl = "https://localhost:9002/occ/v2/basesites";

    allBaseSites(): Promise<BaseSiteListWsDTO> {
        return new OccClient<BaseSiteListWsDTO>()
            .url(BaseSiteService.basesiteurl)
            .method(HttpMethod.GET)
            .fieldSet(FieldSet.BASIC)
            .execute()
    }
}
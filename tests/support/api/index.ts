import { APIRequestContext, expect } from '@playwright/test';
import { adminLogin, adminPassword } from "../fixtures/constants"
import { Movie, Tvshow } from '../fixtures/constants';
import { executeSQL } from '../database';
import 'dotenv/config'

export class Api {
    private request: APIRequestContext
    private baseApi?: string
    private token?: string

    constructor(request: APIRequestContext) {
        this.request = request
        this.baseApi = process.env.BASE_API
    }

    async setToken() {
        const response = await this.request.post(this.baseApi + '/sessions', {
            data: {
                email: adminLogin,
                password: adminPassword
            }
        })
        expect(response.ok()).toBeTruthy()
        const body = JSON.parse(await response.text())
        this.token = body.token
        //console.log(this.token)
    }

    async getCompanyIdByName(companyName: string) {
        const result = await executeSQL(
            `SELECT id FROM companies WHERE name = '${companyName}'`
        );

        const companyId = result.length > 0
            ? result[0].id
            : 'a1981eeb-9031-4714-a2b4-1378fa226b1f'; //Netflix

        return companyId
    }

    async postMovie(movie: Movie) {
        if (!this.token) {
            throw new Error('Token ausente. Execute api.setToken() antes de cadastrar o filme.');
        }

        const companyId = await this.getCompanyIdByName(movie.company)

        const response = await this.request.post(this.baseApi + '/movies', {
            headers: {
                Accept: 'application/json, text/plain, */*',
                Authorization: `Bearer ${this.token}`
            },
            multipart: {
                title: movie.title,
                overview: movie.overview,
                company_id: companyId,
                release_year: String(movie.release_year),
                featured: String(movie.featured),
            }

        })
        expect(response.ok()).toBeTruthy()
    }

    async postTvShow(tvshow: Tvshow) {
        if (!this.token) {
            throw new Error('Token ausente. Execute api.setToken() antes de cadastrar o filme.');
        }

        const companyId = await this.getCompanyIdByName(tvshow.company)

        const response = await this.request.post(this.baseApi + '/tvshows', {
            headers: {
                Accept: 'application/json, text/plain, */*',
                Authorization: `Bearer ${this.token}`
            },
            multipart: {
                title: tvshow.title,
                overview: tvshow.overview,
                company_id: companyId,
                release_year: String(tvshow.release_year),
                seasons: String(tvshow.season),
                featured: String(tvshow.featured),
            }

        })
        expect(response.ok()).toBeTruthy()
    }
}

import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://kbyvataygewzwkl.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_EUWEtay-KasQKpDU9-PHqw_g2SO906s'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// AUTH
export const signUp = async (email, password, role, name, phone) => {
  const { data, error } = await supabase.auth.signUp({
    email, password,
    options: { data: { name, phone, role } }
  })
  if (error) throw error
  await supabase.from('profiles').insert({
    id: data.user.id, name, phone, role, email
  })
  return data
}

export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export const signOut = () => supabase.auth.signOut()

export const getUser = () => supabase.auth.getUser()

// REQUESTS (solicitudes del cliente)
export const publishRequest = async (userId, desc, category, deadline, address, lat, lng) => {
  const { data, error } = await supabase.from('requests').insert({
    client_id: userId, description: desc, category,
    deadline, address, lat, lng, status: 'open'
  }).select().single()
  if (error) throw error
  return data
}

export const getOpenRequests = async (lat, lng, radius = 10) => {
  const { data, error } = await supabase
    .from('requests')
    .select('*, profiles(*)')
    .eq('status', 'open')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

// OFFERS (cotizaciones del técnico)
export const sendOffer = async (requestId, techId, price, message, availability) => {
  const { data, error } = await supabase.from('offers').insert({
    request_id: requestId, tech_id: techId,
    price, message, availability, status: 'pending'
  }).select().single()
  if (error) throw error
  return data
}

export const getOffersForRequest = async (requestId) => {
  const { data, error } = await supabase
    .from('offers')
    .select('*, profiles(*)')
    .eq('request_id', requestId)
    .order('created_at', { ascending: true })
  if (error) throw error
  return data
}

export const acceptOffer = async (offerId, requestId) => {
  await supabase.from('offers').update({ status: 'accepted' }).eq('id', offerId)
  await supabase.from('offers').update({ status: 'rejected' })
    .eq('request_id', requestId).neq('id', offerId)
  await supabase.from('requests').update({ status: 'accepted' }).eq('id', requestId)
}

// CHAT
export const sendMessage = async (chatId, senderId, text) => {
  const { data, error } = await supabase.from('messages').insert({
    chat_id: chatId, sender_id: senderId, text
  }).select().single()
  if (error) throw error
  return data
}

export const getMessages = async (chatId) => {
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('chat_id', chatId)
    .order('created_at', { ascending: true })
  if (error) throw error
  return data
}

export const subscribeToMessages = (chatId, callback) => {
  return supabase
    .channel(`chat:${chatId}`)
    .on('postgres_changes', {
      event: 'INSERT', schema: 'public',
      table: 'messages', filter: `chat_id=eq.${chatId}`
    }, callback)
    .subscribe()
}

// TRACKING
export const updateTechStatus = async (techId, status, lat, lng) => {
  await supabase.from('profiles').update({
    status, current_lat: lat, current_lng: lng, last_seen: new Date()
  }).eq('id', techId)
}

export const subscribeToTechLocation = (techId, callback) => {
  return supabase
    .channel(`tech:${techId}`)
    .on('postgres_changes', {
      event: 'UPDATE', schema: 'public',
      table: 'profiles', filter: `id=eq.${techId}`
    }, callback)
    .subscribe()
}

// NOTIFICATIONS
export const subscribeToNewRequests = (category, callback) => {
  return supabase
    .channel('new_requests')
    .on('postgres_changes', {
      event: 'INSERT', schema: 'public',
      table: 'requests', filter: `category=eq.${category}`
    }, callback)
    .subscribe()
}

export const subscribeToNewOffers = (requestId, callback) => {
  return supabase
    .channel(`offers:${requestId}`)
    .on('postgres_changes', {
      event: 'INSERT', schema: 'public',
      table: 'offers', filter: `request_id=eq.${requestId}`
    }, callback)
    .subscribe()
}

// TECH PROFILE
export const saveTechProfile = async (userId, specialties, priceDay, priceContract, bio, city) => {
  const { error } = await supabase.from('profiles').update({
    specialties, price_day: priceDay,
    price_contract: priceContract, bio, city, verified: false
  }).eq('id', userId)
  if (error) throw error
}

export const getNearbyTechs = async (lat, lng, category = null) => {
  let query = supabase
    .from('profiles')
    .select('*')
    .eq('role', 'tech')
    .eq('available', true)
  if (category) query = query.contains('specialties', [category])
  const { data, error } = await query
  if (error) throw error
  return data
}

// RATINGS
export const submitRating = async (techId, clientId, jobId, stars, comment) => {
  const { error } = await supabase.from('ratings').insert({
    tech_id: techId, client_id: clientId,
    job_id: jobId, stars, comment
  })
  if (error) throw error
  // Update tech average rating
  const { data } = await supabase
    .from('ratings').select('stars').eq('tech_id', techId)
  const avg = data.reduce((s, r) => s + r.stars, 0) / data.length
  await supabase.from('profiles').update({ rating: avg.toFixed(1) }).eq('id', techId)
}
